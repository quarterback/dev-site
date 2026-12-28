(() => {
  const byId = id => document.getElementById(id);
  const rentalExample = {
      actors: ['Weekend stay', 'Host & platform', 'Neighbors', 'Town'],
      pages: [
        ['A guest rents a house for the weekend', 'Imagine a small town with one vacation rental platform. A few owners list spare rooms. Within a year, entire houses on the same block turn over every weekend.'],
        ['The booking pays two parties', 'The host gets the rent. The platform keeps a service fee. I can trace both payments by comparing the guest’s receipt with the host’s payout statement.'],
        ['The party next door lasts until 3 a.m.', 'The guests go home on Sunday. The neighbor who had to be at work at 6 a.m. loses a night’s sleep. Nobody asked her to agree to that part of the deal.'],
        ['The listings disappear before the bills do', 'The town hires a company to check listings against its permits. The platform leaves two years later. The town still has three years left on the contract unless it negotiated a way out.']
      ]
    };
  const parcelExample = {
      actors: ['Packages', 'Carrier & driver', 'Street users', 'City'],
      pages: [
        ['One load of packages leaves the depot', 'A van leaves the depot with 250 packages. Now split that load among five people driving their own cars. The same 250 packages arrive. I want to know how much of the work we just repeated.'],
        ['The driver brings a car to work', 'A carrier can pay someone for a shift and get the use of a vehicle in the bargain. To compare that payment with a fleet driver’s wage, I’d want to see both drivers’ expenses.'],
        ['Other people share the road', 'Imagine the driver double-parks outside an apartment building. The people waiting behind the car had no part in the transaction. I’d measure their delay separately from the driver’s expenses.'],
        ['The city still manages the curb', 'Suppose the city converts parking spaces to loading zones. Even if the carrier moves on, the city has to maintain the signs and markings or pay to change the street again.']
      ]
    };
  const examples = [parcelExample,rentalExample];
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
    const rental = example === 1;
    byId('contract').hidden = byId('rentalMethod').hidden = !rental;
    byId('parcels').hidden = byId('study').hidden = byId('parcelMethod').hidden = rental;
    byId('modelLink').href = rental ? '#contract' : '#parcels';
    highlight(animate);
  }
  cases.forEach((btn,i) => btn.addEventListener('click', () => show(i, page)));
  terms.forEach((btn,i) => btn.addEventListener('click', () => show(example,i)));
  byId('prev').addEventListener('click', () => show(example,page-1));
  byId('next').addEventListener('click', () => show(example,page+1));
  byId('cases').hidden = false;
  document.querySelector('.pager').hidden = false;
  show(0,0,false);
  new ResizeObserver(draw).observe(chart);

  // Fictional contract. Keep all 60 months visible so canceling a payment
  // never changes the scale of the comparison.
  const months = 60, rate = 1000;
  const exit = byId('exit'), cancel = byId('cancel'), grid = byId('months');
  const cash = n => '$' + n.toLocaleString('en-US');
  function account() {
    const used = exit.valueAsNumber;
    const left = months - used;
    const owed = cancel.checked ? 0 : left;
    const when = 'After '+used+' month'+(used===1?'':'s');
    byId('when').textContent = when;
    exit.setAttribute('aria-valuetext',when);
    byId('bill').textContent = cash(owed*rate);
    byId('math').textContent = left===0 ? 'The contract ended when the platform left.' :
      cancel.checked ? left+' monthly payment'+(left===1?'':'s')+' canceled. The town avoids '+cash(left*rate)+'.' :
      owed+' month'+(owed===1?'':'s')+' left × '+cash(rate)+' per month';
    const state = i => i < used ? 'used' : cancel.checked ? 'void' : 'owed';
    const bill = cash(owed*rate);
    rentalExample.pages[3] = [
      owed ? 'The town still owes '+bill : 'The remaining bill is $0',
      'The town signed a five-year deal to check listings against permits. The platform leaves after '+used+' month'+(used===1?'':'s')+'. '+
      (left === 0 ? 'The contract ends at the same time.' : cancel.checked ? 'The town can cancel immediately and owes no further payments.' : 'The town still has '+left+' monthly payment'+(left===1?'':'s')+' of $1,000 left.')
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
    byId('trips').textContent = loads+' depot '+(loads===1?'trip':'trips')+' for '+n+' packages';
    byId('repeat').textContent = loads>1 ? 'Drivers cover the first stretch '+(loads-1)+' more '+(loads===2?'time':'times')+' than with one van.' : 'One vehicle can carry the whole load in one trip.';
    byId('mileage').textContent = 'Estimated vehicle miles for '+n+' packages';
    for(const [type,rate] of [['van',.24],['car',1.51]]) {
      const miles = rate*n;
      byId(type+'Miles').textContent = format.format(miles)+' miles';
      byId(type+'Bar').style.width = 100*miles/(1.51*250)+'%';
    }
    parcelExample.pages[0] = ['Two ways to deliver '+n+' packages',
      n===50 ? 'Either vehicle can carry this load. The number of pickups stays the same. Who supplies the vehicle and pays for its upkeep can still change.' :
        'One driver can take the whole load in a van. Split it among '+['','one','two','three','four','five'][n/50]+' people using their own cars and each has to make the trip from the depot. I want to know who pays for the extra miles.'];
    if (example===0 && page===0) show(0,0,false);
  }
  byId('fleet').hidden = document.querySelector('.dispatch').hidden = false;
  fleet.forEach((button,i)=>button.addEventListener('click',()=>{personal=Boolean(i);dispatch()}));
  volume.addEventListener('input',dispatch);
  dispatch();
})();
