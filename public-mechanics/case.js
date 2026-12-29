(() => {
  const byId = id => document.getElementById(id);
  const rentalExample = {
    actors: ['Weekend stay', 'Host and platform', 'Neighbor', 'Town'],
    pages: [
      ['A guest rents a house for the weekend', 'In this town, people list their homes on one rental platform. The town signs a five-year contract with a company that checks whether each host has a permit.'],
      ['Where the guest’s money goes', 'The host gets the rent, and the platform keeps a service fee. I’d compare the guest’s receipt with the host’s payout to see how much each kept.'],
      ['The party next door lasts until 3 a.m.', 'The guest checks out Sunday morning. Next door, a neighbor heads to work on three hours of sleep. The guest’s receipt won’t tell me about those lost hours.'],
      [] // The contract controls supply the remaining bill.
    ]
  };
  const parcelExample = {
    actors: ['Delivery', 'Carrier and driver', 'Bus riders', 'City'],
    pages: [
      [], // The package count determines the number of trips.
      ['Who supplies the vehicle?', 'The company pays to keep its van on the road. If I use my own car, I want to know how much of my pay I’ll spend on gas, insurance and repairs.'],
      ['A delivery holds up a bus', 'Suppose the driver double-parks outside an apartment building. The passengers have nothing to do with the delivery, but they all have to wait. I’d count the minutes each passenger loses.'],
      ['The city puts in a loading zone', 'The bus gets through faster. Even if the carrier stops delivering to that block, the city still has to maintain the signs and markings or pay to remove them.']
    ]
  };
  const bankExample = { actors:['Checking', 'You and the bank', 'Unknown', 'Unknown'], pages:[] };
  const examples = [parcelExample,rentalExample,bankExample];
  const caseNames = ['parcels','rental','bank'];
  const models = ['parcels','contract','bank'];
  function saveCase() {
    const url = new URL(location.href);
    url.searchParams.set('case',caseNames[example]);
    if (example === 2) url.searchParams.set('response',response.value);
    else url.searchParams.delete('response');
    if (['#parcels','#contract','#bank','#study','#record'].includes(url.hash)) url.hash=models[example];
    history.replaceState(null,'',url);
  }
  const cases = [...byId('cases').querySelectorAll('button')];
  const terms = [...document.querySelectorAll('.terms button')];
  const chart = byId('routes');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let example = 0, page = 0;
  const routes = [];
  function svg(parent, type, attrs = {}) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', type);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    parent.append(node);
    return node;
  }
  // The wires connect the activity to each term. Their widths are constant.
  function draw() {
    const {width:w, height:h} = chart.getBoundingClientRect();
    if (!w || !h) return;
    chart.setAttribute('viewBox', '0 0 '+w+' '+h);
    chart.replaceChildren();
    routes.length = 0;
    const x = i => w * (.11 + i * .26);
    const stroke = Math.min(12, Math.max(5, w / 80));
    const r = stroke * .87;
    const end = h - r - 5;
    const start = r + 5;
    const layer = svg(chart,'g');
    svg(layer,'line',{x1:x(0),x2:x(0),y1:start,y2:end,stroke:'white','stroke-width':2,'stroke-dasharray':'2 6'});
    svg(layer,'circle',{cx:x(0),cy:end,r:r*.65,fill:'white'});
    ['var(--lime)','var(--pink)','var(--mint)'].forEach((color,i) => {
      const g = svg(chart,'g',{fill:color});
      const a = x(0) + (i-1) * stroke * 1.65;
      const b = x(i+1);
      const y = h * (.74 - i*.26);
      const bend = Math.min((b-a)/2.5, h*.40);
      const d = 'M'+a+' '+start+' C'+a+' '+y+' '+(a+bend*.6)+' '+y+' '+(a+bend)+' '+y+
        ' H'+(b-bend)+' C'+(b-bend*.4)+' '+y+' '+b+' '+y+' '+b+' '+end;
      const path = svg(g,'path',{d,stroke:color,'stroke-linecap':'round','stroke-width':stroke,fill:'none'});
      svg(g,'circle',{cx:b,cy:end,r,fill:'var(--blue)',stroke:color,'stroke-width':stroke*.54});
      const dot = svg(g,'circle',{cx:a,cy:start,r:stroke*.31,fill:'var(--ink)',opacity:0});
      routes.push({g,path,dot});
    });
    highlight(false);
  }
  function highlight(animate) {
    routes.forEach(({g,path,dot},i) => {
      const active = page === 0 || page === i+1;
      g.style.opacity = active ? 1 : .23;
      dot.getAnimations().forEach(a => a.cancel());
      if (!active || !animate || reduced.matches || !dot.animate) return;
      const length = path.getTotalLength();
      const frames = Array.from({length:61},(_,k) => {
        const p = path.getPointAtLength(k*length/60);
        return {cx:p.x+'px',cy:p.y+'px',opacity:k===60?0:1};
      });
      dot.animate(frames,{duration:850,easing:'ease-in-out'});
    });
  }
  function show(which,term,animate=true) {
    example = which;
    page = (term+terms.length)%terms.length;
    const {actors,pages} = examples[example];
    cases.forEach((btn,i) => btn.setAttribute('aria-pressed', String(example===i)));
    terms.forEach((btn,i) => btn.setAttribute('aria-pressed', String(page===i)));
    byId('actors').replaceChildren(...actors.map((name,i)=>{
      const el = document.createElement('span');
      el.textContent = name;
      if (page && i && i !== page) el.style.opacity = .84;
      return el;
    }));
    byId('page').textContent = (page+1)+' / 4';
    byId('story').textContent = pages[page][0];
    byId('detail').textContent = pages[page][1];
    byId('contract').hidden = byId('rentalMethod').hidden = example !== 1;
    byId('parcels').hidden = byId('study').hidden = byId('parcelMethod').hidden = example !== 0;
    byId('bank').hidden = byId('bankMethod').hidden = example !== 2;
    byId('modelLink').href = '#'+models[example];
    highlight(animate);
  }
  cases.forEach((btn,i) => btn.addEventListener('click', () => {show(i,page);saveCase()}));
  terms.forEach((btn,i) => btn.addEventListener('click', () => show(example,i)));
  byId('prev').addEventListener('click', () => show(example,page-1));
  byId('next').addEventListener('click', () => show(example,page+1));
  byId('cases').hidden = false;
  document.querySelector('.pager').hidden = false;

  new ResizeObserver(draw).observe(chart);

  // Fictional contract. Keep all 60 months visible so canceling a payment
  // never changes the scale of the comparison.
  const months = 60, rate = 1000;
  const exit = byId('exit'), cancel = byId('cancel'), grid = byId('months');
  const cash = n => '$' + n.toLocaleString('en-US');
  const words = ['zero','one','two','three','four','five','six','seven','eight','nine'];
  const quantity = (n, unit) => (words[n] ?? n)+' '+unit+(n===1?'':'s');
  function account() {
    const used = exit.valueAsNumber;
    const left = months - used;
    const owed = cancel.checked ? 0 : left;
    const when = quantity(used,'month');
    byId('when').textContent = when;
    exit.setAttribute('aria-valuetext',when);
    byId('bill').textContent = cash(owed*rate);
    byId('math').textContent = left===0 ? 'The contract ends when the platform leaves.' :
      cancel.checked ? 'The town cancels the contract and saves '+cash(left*rate)+'.' :
      owed+' month'+(owed===1?'':'s')+' left × '+cash(rate)+' per month';
    const state = i => i < used ? 'used' : cancel.checked ? 'void' : 'owed';
    const bill = cash(owed*rate);
    rentalExample.pages[3] = [
      owed ? 'The town still owes '+bill : 'The remaining bill is $0',
      'The platform leaves after '+when+'. '+
      (left === 0 ? 'The town makes its last payment that month.' :
        cancel.checked ? 'The town cancels the contract and saves '+cash(left*rate)+'.' :
        'The town has to make '+quantity(left,'more payment')+' of $1,000 for a service it can no longer use.')
    ];
    if (example===1 && page===3) show(1,3,false);
    if (window.d3) {
      d3.select(grid).selectAll('span').data(d3.range(months)).join('span').attr('class',state);
    } else {
      if (!grid.childElementCount) for(let i=0;i<months;i++) grid.append(document.createElement('span'));
      [...grid.children].forEach((cell,i) => cell.className=state(i));
    }
  }
  document.querySelector('.controls').hidden = false;
  document.querySelector('.legend').hidden = false;
  exit.addEventListener('input', account);
  cancel.addEventListener('change', account);
  account();

  // Separate the illustrative load diagram from the regional mileage estimates.
  const fleet = [...byId('fleet').querySelectorAll('button')];
  const volume = byId('volume');
  const boxes = Array.from({length:250}, (_,i) => {
    const box = svg(byId('boxes'),'rect',{width:7,height:7,rx:1});
    return {box,i};
  });
  let personal = true;
  const format = new Intl.NumberFormat('en-US',{maximumFractionDigits:1});
  function dispatch() {
    const n = volume.valueAsNumber;
    const loads = Math.ceil(n/(personal ? 50 : 250));
    const roads = byId('roads');
    roads.replaceChildren();
    fleet.forEach((b,i) => b.setAttribute('aria-pressed',String(personal===Boolean(i))));
    byId('units').textContent = n;
    const center = row => 159 + (row-(loads-1)/2)*50;
    const color = personal ? 'var(--car)' : 'var(--van)';
    for(let j=0;j<loads;j++){
      const y=center(j);
      const start = 159+(j-(loads-1)/2)*10;
      const x = personal ? 406 : 272;
      const path = 'M22 '+start+' C130 '+start+' 118 '+y+' 214 '+y+' H'+x;
      svg(roads,'path',{d:path,stroke:color,'stroke-width':6,fill:'none'});
      svg(roads,'path',{d:'M'+x+' '+y+'l-13 -10v20Z',fill:color});
      const car = svg(roads,'g',{transform:'translate('+(personal?244:166)+' '+y+')'});
      svg(car,'rect',{x:-5,y:-9,width:57,height:20,fill:'var(--bg)'});
      svg(car,'path',{d:personal?'M0 8V-2L10 -4L17 -13H35L43 -4L53 0V8Z':'M-24 8V-18H25V-10H39L50 0V8Z',fill:color});
      for(const cx of [personal?11:-10,39])svg(car,'circle',{cx,cy:8,r:6,fill:'var(--fg)',stroke:'var(--bg)','stroke-width':2});
    }
    svg(roads,'path',{d:'M0 183V137L22 122L43 137V183H31V150H12V183Z',fill:'var(--fg)'});
    boxes.forEach(({box,i})=>{
      box.style.opacity = i < n ? '1' : '0';
      const x = personal ? 422+i%10*10 : 292+i%25*9;
      const y = personal ? center(Math.floor(i/50))-23+Math.floor(i%50/10)*10 : 156-(n/25-1)*4.5+Math.floor(i/25)*9;
      box.style.transform = 'translate('+x+'px,'+y+'px)';
      box.style.fill = color;
    });
    byId('trips').textContent = loads+' trip'+(loads===1?'':'s')+' for '+n+' packages';
    byId('repeat').textContent = loads>1 ?
      'That’s '+quantity(loads-1,'more trip')+' to the neighborhood than the van would make.' :
      n===50 ? 'Either vehicle can carry all 50 packages.' : 'The van can carry the whole load in one trip.';
    byId('mileage').textContent = 'Estimated mileage for '+n+' packages';
    for(const [type,rate] of [['van',.24],['car',1.51]]) {
      const miles = rate*n;
      byId(type+'Miles').textContent = format.format(miles)+' miles';
      byId(type+'Bar').style.width = 100*miles/(1.51*250)+'%';
    }
    parcelExample.pages[0] = ['Two ways to deliver '+n+' packages',
      n===50 ? 'Either vehicle can carry all 50 packages in one trip. The company supplies the van. The driver supplies the car.' :
        'One driver can take the whole load in a van. Split it among '+words[n/50]+' drivers using their own cars, and each has to cover the same stretch of road before the first stop.'];
    if (example===0 && page===0) show(0,0,false);
  }
  byId('fleet').hidden = document.querySelector('.dispatch').hidden = false;
  fleet.forEach((button,i)=>button.addEventListener('click',()=>{personal=Boolean(i);dispatch()}));
  volume.addEventListener('input',dispatch);
  dispatch();
  // A monthly counterfactual. Keep the covered bank and account balances fixed.
  const response = byId('response');
  const choices = {
    absorb:  {fee:0, hours:0},
    partial: {fee:3, hours:0},
    all:     {fee:1, hours:0},
    minimum: {fee:5, hours:0},
    hours:   {fee:0, hours:30}
  };
  const accounts = 1000, belowMinimum = 200, lost = 1000;
  const cells = Array.from({length:accounts/10}, () => {
    const cell = document.createElement('span');
    byId('accounts').append(cell);
    return cell;
  });
  const explanation = {
    absorb:'The bank keeps checking free and gives tellers the same hours. Its monthly earnings fall by $1,000.',
    partial:'The bank recovers 60% of the lost revenue. The 800 customers with at least $500 in checking still pay nothing.',
    all:'Compared with the $5 fee, 800 customers pay $1 more apiece. The 200 customers with the lowest balances each save $4.',
    minimum:'The bank collects as much as it would by charging everyone $1. The 200 customers with the lowest balances pay an extra $4 apiece, or $800 in all.',
    hours:'The bank cuts 30 hours of evening work for tellers who earn $20 an hour. It saves as much as it would collect with the $3 fee.'
  };
  function bank() {
    const key = response.value;
    const {fee, hours} = choices[key];
    const count = fee === 0 ? 0 : key === 'all' ? accounts : belowMinimum;
    const fees = fee * count, savings = hours * 20;
    const net = fees + savings - lost;
    const change = net < 0 ? '−'+cash(-net) : cash(net);
    cells.forEach((cell,i) => cell.classList.toggle('pays',i*10<count));
    byId('charged').textContent = fee ? count.toLocaleString('en-US')+' accounts × '+cash(fee)+' each' : 'All 1,000 accounts stay free';
    byId('fees').textContent = cash(fees);
    byId('savings').textContent = cash(savings);
    byId('earnings').textContent = change;
    byId('compare').textContent = explanation[key];
    const capture = (fee ? (count === accounts ? 'All 1,000 customers pay ' : 'The 200 customers with less than $500 in checking pay ')+cash(fee)+' each. ' : 'Nobody pays a checking fee. ')+
      (hours ? 'Tellers lose '+cash(savings)+' in wages. ' : '')+
      (net ? 'The bank earns '+cash(-net)+' less than before the cap.' : 'The bank earns as much as before the cap.');
    const outside = hours ?
      'Suppose 12 customers now need a ride to the bank during the day. If friends drive them and each trip takes 30 minutes, the friends give up six hours this month.' :
      'Unknown. I can tell what the bank charges its customers. I’d have to look beyond their statements to find out whether anyone else bears a cost.';
    const obligation = hours ?
      'Unknown. I’d need to know whether the town agreed to provide rides and how long that agreement lasts.' :
      'Unknown. I’d need to find a law or an agreement that leaves a public agency with work to do or bills to pay after the account closes.';
    bankExample.actors[1] = hours ? 'Bank and tellers' : 'You and the bank';
    bankExample.actors[2] = hours ? 'Friends' : 'Unknown';
    for (const [id,value] of Object.entries({capture,outside,obligation})) byId(id).textContent=value;
    bankExample.pages = [
      [response.selectedOptions[0].textContent,'The cap costs the bank $1,000 a month in debit card revenue. '+explanation[key]],
      [fee ? cash(fees)+' in new checking fees' : 'Checking stays free', capture],
      [hours ? 'Friends give customers a ride' : 'Who else bears a cost?',outside],
      ['Does the public still owe anything?',obligation]
    ];
    if (example===2) show(2,page,false);
  }
  const params = new URLSearchParams(location.search);
  if (Object.hasOwn(choices,params.get('response'))) response.value = params.get('response');
  bank();
  response.addEventListener('change',()=>{bank();saveCase()});
  const requested = caseNames.indexOf(params.get('case'));
  const initial = requested >= 0 ? requested : location.hash === '#bank' ? 2 : location.hash === '#contract' ? 1 : 0;
  show(initial,0,false);
})();
