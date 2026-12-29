// Body contours from the Ocuna logo, via lectpy (see raccoon-LICENSE.txt).
// The ears, mask, muzzle and near/far eyes turn separately over the shoulders.
const link = document.querySelector('.ocuna');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
svg.setAttribute('viewBox','0 -95 1650 510');
svg.setAttribute('aria-hidden','true');
svg.innerHTML = `
  <g fill="currentColor">
    <path id="body" fill-rule="evenodd"/>
    <g id="pivot" fill-rule="evenodd" stroke-linejoin="round"/><g id="head" stroke-linejoin="round">
      <path id="cheek" stroke="currentColor" stroke-width="20" fill="#faf9f5"/>
      <path id="outline" fill="#faf9f5" stroke="currentColor" stroke-width="20"/>
      <path id="ears"/>
      <path id="mask"/>
      <ellipse id="nose" rx="19" ry="13"/>
      <g fill="#faf9f5">
        <ellipse id="near"/><ellipse id="far"/>
      </g>
    </g>
  </g>`;
link.append(svg);
const part = id => svg.querySelector('#'+id);
const head = part('head'), nose = part('nose'), near = part('near'), far = part('far');

// Corresponding Bézier control points in profile and facing the reader.
function pose(id, profile, front) {
  const el = part(id), numbers = /\d+/g;
  const start = profile.match(numbers).map(Number), end = front.match(numbers).map(Number);
  return t => {
    let i = 0;
    el.setAttribute('d',profile.replace(numbers, () => {
      const j = i++;
      return (start[j] + (end[j]-start[j])*t).toFixed(2);
    }));
  };
}
const outline = pose('outline',
  'M659 56 Q686 2 700 18 Q713 18 730 49 Q737 47 742 47 Q773 7 764 41 Q767 49 764 65 Q796 84 807 124 Q816 144 850 163 Q840 199 794 195 Q733 191 687 205 Q665 209 644 224',
  'M620 78 Q588 2 616 4 Q641 1 675 36 Q729 21 783 36 Q817 1 842 4 Q870 2 838 78 Q858 104 865 151 Q817 202 729 225 Q707 225 687 225 Q666 225 655 225 Q649 225 644 225');
// The jaw stays below the mask. The far cheek only comes into view
// when the whole animal pivots and the shoulder clears the face.
const cheek = part('cheek');
cheek.setAttribute('d','M620 78 Q600 104 593 151 Q608 192 644 212');
const facing = pose('outline',
  'M620 78 Q588 2 616 4 Q641 1 675 36 Q729 21 783 36 Q817 1 842 4 Q870 2 838 78 Q858 104 865 151 Q817 202 729 225 Q707 225 687 225 Q666 225 655 225 Q649 225 644 225',
  'M620 78 Q588 2 616 4 Q641 1 675 36 Q729 21 783 36 Q817 1 842 4 Q870 2 838 78 Q858 104 865 151 Q850 192 814 212 Q790 225 752 225 Q714 225 687 224 Q666 223 644 212');
const ears = pose('ears',
  'M685 96 Q680 8 714 57 L723 73 Z M744 51 Q761 26 757 57 L752 60 Z',
  'M632 70 Q595 3 653 45 L661 51 Z M797 51 Q863 3 826 70 L806 58 Z');
const mask = pose('mask',
  'M666 149 Q706 143 746 115 Q781 92 801 137 Q780 145 769 171 Q713 184 666 149 Z M804 137 Q805 129 806 132 Q807 135 808 137 Q807 139 806 139 Q805 139 804 137 Z',
  'M611 142 Q631 131 649 106 Q689 67 718 125 Q700 138 693 176 Q652 180 611 142 Z M740 125 Q768 67 809 106 Q826 131 846 142 Q805 181 765 176 Q759 138 740 125 Z');
function place(el,x,y) {
  el.setAttribute('cx',x);
  el.setAttribute('cy',y);
}
// Ocuna gait adapted from lectpy. Contours run from the far foreleg
// through the body and three openings in the tail.
const contours = [[[608,285],[627,303],[650,320],[674,332],[698,342],[716,352],[743,379],[750,381],[761,382],[769,380],[775,376],[774,371],[768,360],[757,345],[739,327],[716,309],[705,297],[694,283],[687,269],[683,257],[682,247],[685,236],[680,236],[666,242],[644,255],[621,272]],[[648,49],[624,49],[602,46],[576,40],[500,12],[466,4],[432,0],[409,1],[391,3],[366,8],[346,15],[323,25],[295,41],[274,56],[255,73],[178,149],[147,174],[114,195],[58,222],[37,236],[22,249],[13,263],[4,284],[0,302],[10,310],[25,317],[39,322],[58,326],[73,326],[94,324],[115,319],[132,313],[157,299],[174,287],[189,275],[205,258],[222,239],[234,222],[254,191],[257,200],[265,228],[265,244],[263,255],[257,266],[244,280],[219,297],[215,302],[212,335],[210,364],[214,378],[219,384],[224,386],[231,388],[272,388],[273,387],[271,380],[268,374],[263,369],[256,365],[247,365],[245,363],[247,349],[250,338],[254,331],[258,327],[276,324],[297,319],[324,310],[347,298],[364,286],[385,266],[399,247],[406,232],[410,220],[415,197],[414,173],[412,162],[408,152],[405,146],[405,166],[403,182],[399,199],[394,211],[381,236],[369,252],[357,263],[334,281],[318,289],[303,295],[274,303],[252,306],[241,306],[241,305],[248,301],[259,293],[273,278],[281,263],[285,250],[285,225],[274,185],[270,160],[270,145],[272,133],[278,110],[286,91],[297,75],[313,59],[326,49],[339,41],[362,31],[379,26],[398,22],[411,21],[443,21],[464,24],[490,30],[567,58],[605,67],[619,68],[642,68],[685,60],[682,198],[626,222],[613,230],[595,244],[580,260],[563,283],[548,312],[542,331],[539,352],[538,354],[529,333],[524,312],[521,290],[521,266],[525,242],[532,220],[540,201],[555,178],[539,189],[529,200],[518,214],[511,228],[498,227],[467,228],[443,232],[422,239],[413,256],[400,274],[381,293],[371,302],[371,321],[366,347],[367,352],[373,357],[402,379],[416,387],[484,387],[482,378],[474,369],[462,365],[441,364],[423,352],[415,343],[415,339],[430,322],[445,299],[453,280],[461,250],[482,247],[501,247],[505,249],[502,262],[501,271],[502,294],[504,313],[509,335],[514,350],[529,384],[535,388],[597,388],[598,386],[593,376],[585,369],[574,365],[560,363],[560,350],[564,328],[574,303],[588,282],[599,270],[611,258],[627,246],[650,232],[681,222],[682,47]],[[92,226],[95,244],[102,263],[112,278],[128,294],[117,299],[104,304],[89,307],[78,296],[66,277],[61,260],[60,244],[63,239]],[[157,188],[159,189],[162,202],[169,217],[178,229],[194,244],[173,265],[167,270],[158,263],[147,252],[141,244],[133,228],[128,210],[128,207],[146,197]],[[217,135],[218,137],[221,151],[226,160],[233,171],[240,179],[220,210],[207,197],[202,191],[194,175],[190,164],[190,161]]];
// Pivot about the center of the torso. These profile-to-front contours keep
// the chest broad while the rump and striped tail pass behind it.
const pivot = part('pivot');
function pivotPath(id,side,front,fill='currentColor',stroke=0) {
  const path = document.createElementNS(svg.namespaceURI,'path');
  path.id = id;
  path.setAttribute('fill',fill);
  path.setAttribute('stroke',stroke?'currentColor':'none');
  path.setAttribute('stroke-width',stroke);
  if (id==='tail') path.setAttribute('fill-rule','evenodd');
  pivot.append(path);
  return {side, front, path, draw:pose(id,side,front)};
}
const tail = pivotPath('tail',
  'M300 60 Q188 162 90 208 Q5 235 0 304 Q130 383 270 174 Z M43 245 Q47 292 86 308 L115 300 Q74 269 71 230 Z M124 200 Q127 248 165 274 L192 249 Q155 222 153 179 Z M208 168 Q215 184 224 199 L244 176 Q229 162 228 153 Z',
  'M430 136 Q415 170 404 210 Q390 236 384 268 Q439 290 456 172 Z M401 231 Q401 245 404 260 L409 258 Q406 241 407 224 Z M412 199 Q413 216 417 232 L420 222 Q417 201 417 183 Z M420 144 Q423 171 425 190 L428 175 Q426 155 425 120 Z');
const hind = pivotPath('hind',
  'M273 185 Q274 273 216 300 L211 366 Q210 390 237 387 L274 387 Q270 365 245 363 L251 327 Q378 298 402 197 Z M418 230 Q408 270 372 305 L367 350 L418 387 L483 387 Q475 365 442 365 L414 341 Q451 298 465 236 Z',
  'M325 180 Q316 254 311 290 L307 340 Q308 357 320 358 L361 358 Q362 339 344 333 L349 301 Q364 267 385 222 Z M479 200 Q493 259 511 300 L516 333 L501 358 L552 358 Q556 345 552 328 L549 290 Q544 250 535 180 Z');
const trunk = pivotPath('trunk',
  'M674 61 C567 57 517 9 428 10 C320 11 247 87 264 181 Q297 277 243 312 Q358 304 398 247 Q453 232 509 238 Q583 233 659 216 C659 216 659 216 659 216 C659 216 659 216 659 216',
  'M430 25 C348 23 281 105 306 244 C311 274 325 299 343 297 Q366 290 385 290 Q412 289 430 289 Q448 289 475 290 Q494 290 517 297 C535 299 549 274 554 244 C579 105 512 23 430 25',
  '#faf9f5',20);
const foreA = pivotPath('foreA',
  'M553 183 Q481 229 508 331 L532 387 L598 387 Q590 364 559 362 Q565 269 659 224 L614 225 Q561 246 538 349 Q508 248 553 183 Z',
  'M343 204 Q329 243 337 327 L338 387 L399 387 Q402 367 379 359 Q381 267 399 220 L383 220 Q363 265 361 352 Q342 300 343 204 Z');
const foreB = pivotPath('foreB',
  'M683 228 Q685 281 722 311 L775 376 L748 383 Q720 347 700 341 Q623 313 609 285 L628 269 Q666 312 705 321 Q672 291 683 228 Z',
  'M517 204 Q531 243 523 327 L522 387 L461 387 Q458 367 481 359 Q479 267 461 220 L477 220 Q497 265 499 352 Q518 300 517 204 Z');
// Match each paw to its own track across the front stance, so the
// near foot becomes the far foot without swapping legs mid-step.
function reverseX(d) {
  let i = 0;
  return d.replace(/\d+/g,n => i++%2 ? n : 860-Number(n));
}
const leftA = pose('foreA',foreA.front,reverseX(foreB.side));
const leftB = pose('foreB',foreB.front,reverseX(foreA.side));
// For the rear paws the left profile needs the opposite winding.
const leftHind = pose('hind',hind.front,
  'M395 236 Q409 298 446 341 L418 365 Q395 365 377 387 L442 387 Q479 362 493 350 L488 305 Q452 270 442 230 Z M458 197 Q482 298 609 327 L615 363 L598 366 L586 387 Q650 393 649 366 L644 300 Q586 273 587 185 Z');

function pivotPose(t) {
  // The back reaches a symmetric front silhouette before the tail
  // passes out of sight behind it. Round off the motion at both joins.
  function sweep(piece,mid) {
    const after = t >= mid;
    const amount = ease(after ? (1-t)/(1-mid) : t/mid);
    piece.draw(amount);
    piece.path.setAttribute('transform',after ? 'translate(860 0) scale(-1 1)' : '');
  }
  sweep(trunk,.52);
  sweep(tail,.60);
  function step(piece,exit,mid,height) {
    const after = t >= mid;
    const f = ease(after ? (t-mid)/(1-mid) : t/mid);
    if (after) exit(f);
    else piece.draw(f);
    const lift = height*Math.sin(Math.PI*f)**2;
    piece.path.setAttribute('transform','translate(0 '+(-lift)+')');
  }
  step(foreA,leftA,.43,26);
  step(foreB,leftB,.54,20);
  step(hind,leftHind,.56,10);
}

const body = part('body');
function paw(phase, offset, rest, strength) {
  const cycle = (phase + offset) % 1;
  const swing = Math.max(0, (cycle-.62)/.38);
  const x = cycle < .62 ? 85-170*cycle/.62 : 170*ease(swing)-85;
  return [(rest+x)*strength, -32*Math.sin(Math.PI*swing)**2*strength];
}
function curve(points) {
  const mid = (a,b) => Math.round((a[0]+b[0])/2)+' '+Math.round((a[1]+b[1])/2);
  return 'M'+mid(points.at(-1),points[0])+points.map(([x,y],i)=>
    'Q'+Math.round(x)+' '+Math.round(y)+' '+mid(points[i],points[(i+1)%points.length])).join('')+'Z';
}
function walk(distance, strength, time) {
  // The planted paw moves back by the same distance the body moves forward.
  const phase = distance*.62/170;
  const feet = [paw(phase,0,0,strength),paw(phase,.5,-40,strength),
                paw(phase,.75,-10,strength),paw(phase,.25,-65,strength)];
  const bob = 5*Math.cos(4*Math.PI*phase)*strength;
  const sway = .06*Math.sin(phase*Math.PI)*strength+.025*Math.sin(time*.005);
  const paths = contours.map((points,k) => curve(points.map(([x,y],i) => {
    // Original head points are replaced by the independent turning head.
    const v = i<120 ? i+26 : i+81;
    if (k>1 || (k===1 && v>=40 && v<=65)) {
      const a = sway*ease((320-x)/85)*ease((y-95)/65);
      return [x-(y-132)*a,y+(x-245)*a+bob];
    }
    let foot = -1;
    if (!k) foot=3;
    else if (v>=66 && v<=127) foot=0;
    else if (v>=227 && v<=249) foot=1;
    else if ((v>=203 && v<=222) || (v>=253 && v<=274)) foot=2;
    if (foot<0) return [x,y+bob];
    const weight= ease((y-[245,235,210,235][foot])/[105,125,150,130][foot]);
    return [x+feet[foot][0]*weight,y+bob+(feet[foot][1]-bob)*weight];
  })));
  body.setAttribute('d',paths.join(''));
  return bob;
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
    const ms = now-start;
    if (ms >= 4440 || reduce.matches) return stop();
    const ramp = (a,b) => ease((ms-a)/(b-a));
    // Linear travel between short acceleration and braking intervals.
    function travel(t) {
      const u = Math.min(1,Math.max(0,t)), a=.14;
      if (u<a) return u*u/(2*a*(1-a));
      if (u>1-a) return 1-(1-u)**2/(2*a*(1-a));
      return (u-a/2)/(1-a);
    }
    const t = Math.min(1,Math.max(0,(ms-2300)/1080));
    const retreat = 1060*travel((ms-3380)/1060);
    const approach = 1060*travel(ms/1180);
    const actor = svg.firstElementChild;
    actor.setAttribute('transform','translate('+(approach-900-retreat)+' 0)');
    svg.style.visibility = 'visible';

    // Blend the articulated walk into the pivot while the paws settle.
    const blend = ramp(2240,2350)-ramp(3330,3440);
    body.style.opacity = Math.min(1,2-2*blend);
    pivot.style.opacity = Math.min(1,2*blend);
    const returning = t > .8;
    const stride = returning ? retreat : approach;
    const moving = returning ? ramp(3380,3560) : 1-ramp(970,1180);
    if (blend>0) pivotPose(t);
    body.setAttribute('transform',returning ? 'translate(860 0) scale(-1 1)' : '');
    const bob = blend===1 ? 0 : walk(stride,moving,ms);

    const turn = ramp(1190,1690)-ramp(3040,3380);
    const gaze = ramp(1120,1580)-ramp(3000,3340);
    const blink = 1-ramp(1920,1990)+ramp(2020,2110);
    const tilt = -4*(ramp(1640,1880)-ramp(2090,2300));
    // Move the face on a continuous arc. The eyes lead the shoulders
    // and the cheek stays visible as the body passes through center.
    const lead = t<.49 ? .5*ease(t/.49) : .5+.5*ease((t-.49)/.51);
    const center = 729-598*lead;
    const lift = 14*Math.sin(Math.PI*lead);
    const left = t >= .49;
    const exposed = ease((t-.26)/.16)-ease((t-.55)/.13);
    head.setAttribute('transform','translate('+center+' '+(bob-lift)+') scale('+
      (left ? -1 : 1)+' 1) translate(-729 0) rotate('+tilt+' 644 225)');
    if (exposed>0 && turn===1) facing(exposed);
    else outline(turn);

    cheek.setAttribute('opacity',exposed);
    ears(turn); mask(turn);
    const yaw = Math.sin(turn*Math.PI/2);
    place(nose,841-112*turn,167+19*yaw);
    place(near,772-88*turn-6*gaze,131-6*turn);
    place(far,806-26*turn,134-9*turn);
    const reveal = ease((turn-.33)/.55);
    near.setAttribute('rx',10+3*turn);
    near.setAttribute('ry',11*blink);
    far.setAttribute('rx',13*reveal);
    far.setAttribute('ry',11*blink*reveal);
    frame = requestAnimationFrame(draw);
  }
  frame = requestAnimationFrame(draw);
}
link.addEventListener('pointerenter',e => { if (e.pointerType !== 'touch') play(); });
link.addEventListener('focus',() => { if (link.matches(':focus-visible')) play(); });
reduce.addEventListener('change',stop);
