// Ocuna logo and walking gait adapted from lectpy (see raccoon-LICENSE.txt).
const link = document.querySelector('.ocuna');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
const body = document.createElementNS(svg.namespaceURI,'g');
const leg = document.createElementNS(svg.namespaceURI,'path');
const mark = document.createElementNS(svg.namespaceURI,'path');
body.append(leg,mark);
const lane = 1420;
svg.setAttribute('viewBox','0 -95 '+lane+' 510');
svg.setAttribute('aria-hidden','true');
body.setAttribute('fill','currentColor');
body.setAttribute('fill-rule','evenodd');
svg.append(body);
link.append(svg);

// Far foreleg, main silhouette, three tail stripes, and eye.
const contours = [
  [[608,285],[627,303],[650,320],[674,332],[698,342],[716,352],[743,379],[750,381],[761,382],[769,380],[775,376],[774,371],[768,360],[757,345],[739,327],[716,309],[705,297],[694,283],[687,269],[683,257],[682,247],[685,236],[680,236],[666,242],[644,255],[621,272]],
  [[859,165],[854,157],[830,141],[821,131],[816,123],[806,98],[801,86],[791,73],[781,64],[772,58],[774,46],[774,31],[772,22],[767,16],[762,15],[755,18],[745,25],[731,39],[722,24],[712,15],[705,11],[696,10],[687,15],[679,22],[674,30],[667,46],[648,49],[624,49],[602,46],[576,40],[500,12],[466,4],[432,0],[409,1],[391,3],[366,8],[346,15],[323,25],[295,41],[274,56],[255,73],[178,149],[147,174],[114,195],[58,222],[37,236],[22,249],[13,263],[4,284],[0,302],[10,310],[25,317],[39,322],[58,326],[73,326],[94,324],[115,319],[132,313],[157,299],[174,287],[189,275],[205,258],[222,239],[234,222],[254,191],[257,200],[265,228],[265,244],[263,255],[257,266],[244,280],[219,297],[215,302],[212,335],[210,364],[214,378],[219,384],[224,386],[231,388],[272,388],[273,387],[271,380],[268,374],[263,369],[256,365],[247,365],[245,363],[247,349],[250,338],[254,331],[258,327],[276,324],[297,319],[324,310],[347,298],[364,286],[385,266],[399,247],[406,232],[410,220],[415,197],[414,173],[412,162],[408,152],[405,146],[405,166],[403,182],[399,199],[394,211],[381,236],[369,252],[357,263],[334,281],[318,289],[303,295],[274,303],[252,306],[241,306],[241,305],[248,301],[259,293],[273,278],[281,263],[285,250],[285,225],[274,185],[270,160],[270,145],[272,133],[278,110],[286,91],[297,75],[313,59],[326,49],[339,41],[362,31],[379,26],[398,22],[411,21],[443,21],[464,24],[490,30],[567,58],[605,67],[619,68],[642,68],[656,67],[665,65],[666,78],[670,96],[673,95],[689,85],[686,70],[687,51],[693,35],[697,31],[701,30],[704,31],[712,40],[716,48],[721,60],[733,59],[751,64],[763,70],[774,78],[781,86],[790,98],[795,110],[798,118],[797,119],[786,109],[777,106],[766,106],[760,107],[748,113],[712,138],[691,147],[674,150],[685,158],[698,165],[711,168],[729,171],[770,171],[772,170],[780,159],[790,149],[799,143],[809,140],[819,150],[830,157],[828,166],[830,174],[832,177],[829,181],[822,184],[810,188],[785,188],[762,186],[740,187],[719,189],[695,194],[679,198],[661,204],[626,222],[613,230],[595,244],[580,260],[563,283],[548,312],[542,331],[539,352],[538,354],[529,333],[524,312],[521,290],[521,266],[525,242],[532,220],[540,201],[555,178],[539,189],[529,200],[518,214],[511,228],[498,227],[467,228],[443,232],[422,239],[413,256],[400,274],[381,293],[371,302],[371,321],[366,347],[367,352],[373,357],[402,379],[416,387],[484,387],[482,378],[474,369],[462,365],[441,364],[423,352],[415,343],[415,339],[430,322],[445,299],[453,280],[461,250],[482,247],[501,247],[505,249],[502,262],[501,271],[502,294],[504,313],[509,335],[514,350],[529,384],[535,388],[597,388],[598,386],[593,376],[585,369],[574,365],[560,363],[560,350],[564,328],[574,303],[588,282],[599,270],[611,258],[627,246],[650,232],[668,223],[695,214],[719,208],[741,204],[757,203],[806,203],[824,199],[833,194],[845,186],[853,178],[858,170]],
  [[92,226],[95,244],[102,263],[112,278],[128,294],[117,299],[104,304],[89,307],[78,296],[66,277],[61,260],[60,244],[63,239]],
  [[157,188],[159,189],[162,202],[169,217],[178,229],[194,244],[173,265],[167,270],[158,263],[147,252],[141,244],[133,228],[128,210],[128,207],[146,197]],
  [[217,135],[218,137],[221,151],[226,160],[233,171],[240,179],[220,210],[207,197],[202,191],[194,175],[190,164],[190,161]],
  [[773,125],[777,127],[777,135],[774,135],[769,129]]
];
function paw(phase, offset, rest) {
  const cycle = (phase + offset) % 1;
  const swing = Math.max(0, (cycle-.62)/.38);
  const x = cycle < .62 ? 85-170*cycle/.62 : 170*ease(swing)-85;
  return [rest+x, -32*Math.sin(Math.PI*swing)**2];
}
function curve(points) {
  const mid = (a,b) => Math.round((a[0]+b[0])/2)+' '+Math.round((a[1]+b[1])/2);
  return 'M'+mid(points.at(-1),points[0])+points.map(([x,y],i)=>
    'Q'+Math.round(x)+' '+Math.round(y)+' '+mid(points[i],points[(i+1)%points.length])).join('')+'Z';
}
function walk(distance, time) {
  // The planted paw moves back by the same distance the body moves forward.
  const phase = distance*.62/170;
  const feet = [paw(phase,0,0),paw(phase,.5,-40),
                paw(phase,.75,-10),paw(phase,.25,-65)];
  const bob = 5*Math.cos(4*Math.PI*phase);
  const sway = .06*Math.sin(phase*Math.PI)+.025*Math.sin(time*.005);
  const paths = contours.map((points,k) => curve(points.map(([x,y],i) => {
    const v = i;
    if (k>1 || (k===1 && v>=40 && v<=65)) {
      const a = sway*ease((320-x)/85)*ease((y-95)/65);
      return [x-(y-132)*a,y+(x-245)*a+bob];
    }
    let foot = -1;
    if (!k) foot=3;
    else if (v>=66 && v<=127) foot=0;
    else if (v>=227 && v<=249) foot=1;
    else if ((v>=201 && v<=222) || (v>=253 && v<=280)) foot=2;
    if (foot<0) return [x,y+bob];
    const weight= ease((y-[245,235,210,235][foot])/[105,125,150,130][foot]);
    return [x+feet[foot][0]*weight,y+bob+(feet[foot][1]-bob)*weight];
  })));
  leg.setAttribute('d',paths[0]);
  mark.setAttribute('d',paths.slice(1).join(''));

}

const ease = x => x<=0 ? 0 : x>=1 ? 1 : x*x*(3-2*x);

let frame;
function stop() {
  cancelAnimationFrame(frame);
  frame = null;
  svg.style.visibility = 'hidden';
}
function play() {
  if (frame || reduce.matches) return;
  const start = performance.now();
  function draw(now) {
    // The SVG clips both ends of the lane. The paws advance at a steady
    // cadence until the entire tail has crossed the right edge.
    const elapsed = now-start;
    const distance = elapsed*.97;
    const x = distance-885;
    if (x>lane+40 || reduce.matches) return stop();
    walk(distance,elapsed);
    body.setAttribute('transform','translate('+x+' 0)');
    svg.style.visibility = 'visible';
    frame = requestAnimationFrame(draw);
  }
  frame = requestAnimationFrame(draw);
}
link.addEventListener('pointerenter',e => { if (e.pointerType !== 'touch') play(); });
link.addEventListener('focus',() => { if (link.matches(':focus-visible')) play(); });
reduce.addEventListener('change',stop);
