/* Fair wind • a layer-cut harbour for Towline's title screen.
   Painted from back to front. The coastline stretches to the viewport;
   the sun, lighthouse and tug are separate plates to keep their proportions. */
(() => {
  'use strict';
  const plate = document.querySelector('#fairwind .fairwind-art');
  if (!plate) return;
  let seed = 6594;
  const rand = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
  const draw = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join('');
  const n = Math.round;
  const pine = (x,y,h) => '<path transform="translate('+x+' '+y+') scale('+(h/100).toFixed(2)+')" d="M0-100 10-65 6-66 16-43 10-46 24-19 17-21 28 1-24 1-15-21-22-18-10-45-15-41-4-67-10-64Z"/>';
  const ridge = (count, color, x0, width, at, size) => '<g fill="'+color+'">'+draw(count,i=>{
    const x=n(x0+(i+rand())*width/count);
    return pine(x,n(at(x)),n(size*(.27+rand()**2)));
  })+'</g>';
  const chop = (x,y,w,h,c,a) => '<path opacity="'+a+'" fill="'+c+'" d="M'+n(x)+' '+n(y)+'l'+n(.65*w)+' '+n(-.32*h)+' '+n(.35*w)+' '+n(.55*h)+' '+n(-.42*w)+' '+n(.54*h)+'Z"/>';
  const water=draw(510,()=>{
    const r=rand(), y=450+550*r, x=rand()*1640-60;
    const light=rand()>.31;
    return chop(x,y,(10+rand()*94)*(.32+r),1+r*rand()*12,light?'#a3eddb':'#002835',(.035+rand()*(light?.16:.22)).toFixed(2));
  });
  const glints=draw(190,()=>{
    const r=rand(), y=450+455*r, x=1048+(rand()-.5)*(.62+rand())*(242+290*r);
    return chop(x,y,(2+rand()**2*84)*(.62+r),2+rand()*4+r*4,rand()<.4?'#ffb95a':'#fff2bd',((.2+rand()*.8)*(1-r*.8)).toFixed(2));
  });
  const cloud = '<path d="M0 41 Q30 39 74 37L95 27 142 26Q165-8 217 6Q259-1 285 26L366 30 382 38 479 41 309 44 101 43Z"/>';
  const gleam = '<path d="M0-12 2-3 15 0 2 2 0 13-2 2-14 0-2-2Z"/>';
  plate.innerHTML=`
  <svg class="fw-sky" viewBox="0 0 1600 1000" preserveAspectRatio="none">
   <defs>
    <linearGradient id="fw-sky-grad" x2="0" y2="1">
     <stop stop-color="#78b8b7"/><stop offset=".36" stop-color="#ebd6a2"/><stop offset=".67" stop-color="#ffd490"/><stop offset="1" stop-color="#fc964b"/>
    </linearGradient>
    <linearGradient id="fw-sea-grad" x2=".1" y2="1">
     <stop stop-color="#6bbfba"/><stop offset=".22" stop-color="#248e91"/><stop offset=".62" stop-color="#0c626e"/><stop offset="1" stop-color="#053d53"/>
    </linearGradient>
    <linearGradient id="fw-deep-grad" x2="1" y2=".3">
     <stop stop-color="#083c43" stop-opacity=".9"/><stop offset=".45" stop-color="#092f36" stop-opacity=".6"/><stop offset="1" stop-color="#043241" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="fw-sunglow"><stop stop-color="#fff8c9"/><stop offset=".41" stop-color="#ffdb88" stop-opacity=".9"/><stop offset="1" stop-color="#ffcc71" stop-opacity="0"/></radialGradient>
    <linearGradient id="fw-track" x2="0" y2="1"><stop stop-color="#ffd784" stop-opacity=".9"/><stop offset=".34" stop-color="#ffb15c" stop-opacity=".34"/><stop offset="1" stop-color="#ef8b4c" stop-opacity="0"/></linearGradient>
   </defs>
   <path fill="url(#fw-sky-grad)" d="M0 0h1600v452H0z"/>
   <ellipse cx="1048" cy="296" rx="410" ry="310" fill="url(#fw-sunglow)"/>
   <g fill="#fff1c9" opacity=".56">
    <g transform="translate(-164,57) scale(1.0 1.55)">${cloud}</g>
    <g transform="translate(343,32) scale(.44 .39)">${cloud}</g>
    <g transform="translate(545,126) scale(.7 .68)">${cloud}</g>
    <g transform="translate(1212,51) scale(1.4 1.6)">${cloud}</g>
   </g>
  </svg>
  <div class="fw-sun"></div>
  <svg class="fw-landscape" viewBox="0 0 1600 1000" preserveAspectRatio="none">
   <g fill="#fff5d2">
    <path d="M732 197l70-3 16-13 29 2q27-28 72-8l23 13 104 5-66 6-117 1Z" opacity=".78"/>
    <path d="M985 226l65-5 36-1 42-13q41-45 122-1l25-2q69-40 128 4l103 10-177 6Z" opacity=".68"/>
    <path d="M73 126h345l-237 4Z M436 158l151-2 51 2Z M1215 253l190-2-106 4Z M808 235l92-4 59 2Z"/>
   </g>
   <path fill="#df9564" d="M0 324 123 312 138 278 212 300 326 270 450 319 509 315 713 289 814 341 866 328 946 365 1034 343 1106 352 1170 319 1213 314 1241 286 1323 322 1427 308 1600 350V450H0Z"/>
   <path fill="#ffce87" d="M812 342l53-14 55 26-51-17-11 5-12-3Z M1106 352l64-33 43-5 28-28 36 18-40-9-28 31-32-2Z"/>
   <path fill="#a78976" d="M0 407V278L135 252 242 305 356 291 425 327 527 309 584 328 638 323 724 352 760 349 888 388 969 412 1041 392 1065 398 1169 366 1216 355 1322 368 1450 304 1600 279V451H0Z"/>
   <path fill="#b66c4c" opacity=".5" d="M148 329 315 306 370 316 500 339 604 334 691 357 907 411 588 383Z"/>
   <path fill="#657875" d="M0 451V280L139 283 253 325 378 344 472 337 544 384 643 370 730 386 823 425 1015 438 1166 397 1210 393 1283 365 1320 368 1456 323 1600 257V452Z"/>
   ${ridge(130,'#657875',1080,520,x=>435-(x-1080)*.29,23)}
   <g fill="#3b6464">
    <path d="M0 450V281L178 320 376 364 455 369 490 399 569 409 770 430 798 451Z"/>
    ${ridge(94,'#3b6464',40,630,x=>307+.21*x,37)}
    <path d="M1600 266l-93 32-70 31-35 7-14 35-16 1-52 43-33 3-58 20-12 13h383Z"/>
    ${ridge(54,'#3b6464',1395,212,x=>357-(x-1395)*.35,66)}
   </g>
   <g fill="#1e484c">
    <path d="M0 257 160 325 248 321 325 355 398 385 454 391 517 422 581 427 635 454H0Z"/>
    ${ridge(84,'#1e484c',0,490,x=>294+x*.24,69)}
    <path d="M1600 337 1536 366 1411 391 1345 405 1322 432 1264 439 1251 452H1600Z"/>
    ${ridge(33,'#1e484c',1480,134,x=>406-(x-1480)*.46,55)}
   </g>
   <g fill="#133941">
    <path d="M0 449V231L62 304 88 316 105 349 194 379 269 372 311 402 337 414 448 444 454 453Z"/>
    ${ridge(51,'#133941',-10,293,x=>318+x*.35,99)}
   </g>
   <g fill="#294f50">
    <path d="M465 454v-15h263v15zm10-15v-25l33-14 45 13v26zm89 0v-15l26-9 31 11v13zM652 442v-19h53v19z"/>
    <path d="M648 442v-67h4v67zm38-2v-58h4v58zm-72 5v-62h6v62z"/>
    <path d="M632 411h44v4h-44zm55-30 68 33-3 4-65-32zM618 380l-49 34 4 3 45-30z"/>
    <path d="M723 451v-4h82v4zm-17-23h93l-9 12h-73zm18 0v-11h28v11zm15-12v-18h2v18z"/>
   </g>
   <path fill="#ffdea0" d="M488 419h8v6h-8zm13 0h8v6h-8zm26 0h8v6h-8zm53 10h17v4h-17zm85 1h23v4h-23zm66-9h15v3h-15z"/>
   <path fill="url(#fw-sea-grad)" d="M0 449h1600v551H0z"/>
   <path fill="url(#fw-track)" d="M936 449h213l-32 13 61 5-36 4 73 8-107 19 91 5-138 9 120 7-70 12 115 8-75 20 32 48-17 47 75 46-29 74 40 45-417 43 56-90-24-105 37-60-36-11 76-18-63-24 49-11-68-27 58-6-73-7 100-11-74-6 39-12-57-5 42-10-12-5 49-3Z"/>
   <path fill="#204956" opacity=".56" d="M0 448h756l-144 12 60 7-164 12 31 6-142 8 56 15-453 70zM1600 449h-348l118 15-79 5 126 11-82 14 265 44Z"/>
   <path fill="#eeffdf" d="M0 450h835l-140 2-439 5zM1130 451h470l-332 3z"/>
   ${water}
   <g class="fw-shimmer">${glints}</g>
   <path fill="url(#fw-deep-grad)" d="M0 446h1060v554H0z"/>
   <g fill="#ffeac0">
    <g transform="translate(870 501) scale(.65)">${gleam}</g>
    <g transform="translate(1360 862) scale(.8)">${gleam}</g>
    <g transform="translate(789 842) scale(.59)">${gleam}</g>
    <g transform="translate(914 739) scale(.75)">${gleam}</g>
   </g>
  </svg>
  <svg class="fw-light" viewBox="0 0 262 298">
   <path fill="#efaa60" d="M73 218 92 159l80-6 28 42Z"/>
   <path fill="#1b4449" d="M0 290 19 270 39 271 48 248 70 242 83 214 116 208 136 194 183 196 209 215 247 212 262 227V292Z"/>
   <path fill="#527066" d="m42 278 12-25 21-4 16-24 36-9-18 25-14-2-16 25zm63-10 27-35 46-8-27 29-14-8z"/>
   <path fill="#eee1ba" d="M114 78h38l17 123-74 16Z"/>
   <path fill="#c14b30" d="m111 110 46-2 5 32-56 7Z"/>
   <path fill="#1d4248" d="m141 79 11-1 17 124-22 4z" opacity=".53"/>
   <path fill="#173741" d="m119 178 12-1v33l-14 3zM124 153h6v11h-7zm3-62h5v10h-6zM102 64h61v8l-13 9h-36l-12-9Zm7-29h46v29h-46z"/>
   <path fill="#ffd06c" d="M114 37h37v22h-37z"/>
   <path fill="#fffdd6" d="M121 37h18v22h-18z"/>
   <path fill="#173741" d="M101 35v-4l26-17h9l27 16v5zM131 0h3v18h-3z"/>
   <path stroke="#193b42" fill="none" stroke-width="2" d="M124 35v28m16-28v28m-40 4V53h64v14"/>
   <path fill="#d4572d" d="M106 31h32l-6-16h-5z"/>
   <g class="fw-flash" transform="translate(131 47)" fill="#fffddf"><circle r="25" opacity=".2"/>${gleam}</g>
   <path fill="#ffdf9c" d="M72 218v-24l20-15 13 12v23zM163 194v-31l15-12 16 12v31z"/>
   <path fill="#a63622" d="m65 195 26-21 15 13v7l-15-11-17 12ZM158 166l21-20 22 20h-9l-12-11-15 11Z"/>
   <path fill="#11343b" d="M84 218v-17h6v15zM170 186v-15h5v15zm11-4v-10h5v10Z"/>
   <path fill="#e3d797" d="m47 291-35-6 18-3-30 7 36 5h146z"/>
  </svg>
  <svg class="fw-gulls" viewBox="0 0 285 107">
   <path fill="#173d44" d="M0 61q29-15 47 4 14-25 44-22-28 6-43 31Q27 54 0 61Zm95-46q19-7 34 9 11-10 31-10-17 2-32 16-13-14-33-15Zm65 65q21-3 34 9 16-19 44-15-23 3-42 22-16-12-36-16Zm80-45q12-8 22 3 12-11 23-6-15 1-23 11-12-11-22-8Z"/>
  </svg>
  <svg class="fw-boat" viewBox="0 0 860 640" xmlns:xlink="http://www.w3.org/1999/xlink">${tug()}</svg>
  `;
  function tug() {
   const tyre = '<circle r="25" fill="#132f38" stroke="#081d2a" stroke-width="5"/><circle r="11" fill="#081923" stroke="#274753" stroke-width="4"/><path d="M-21 8A22 22 0 0 1 9-21" fill="none" stroke="#55707a" stroke-width="3"/><path d="M-1-21V-43" stroke-width="6" stroke="#0c2931"/>';
   const crate = '<path d="m-47-34 59-13 36 15-55 16Z" fill="#f4c46a"/><path d="m-47-34 40 18v51l-40-17z" fill="#bb602c"/><path d="m-7-16 55-16v54l-55 13Z" fill="#8a4123"/><path fill="none" stroke="#e39943" stroke-width="7" d="m-4-15 48-13v47l-48 13zm0 0 48 34M-4 32 44-28"/><path d="m-32-37 40 17v52m-16-72 41 14v52m-77-55L-9 34" stroke="#ffdf8f" stroke-width="5" fill="none"/>';
   return `
   <defs>
    <linearGradient id="fw-hull" x2=".15" y2="1"><stop stop-color="#345864"/><stop offset="1" stop-color="#102b39"/></linearGradient>
    <linearGradient id="fw-reflection" x2="0" y2="1"><stop stop-color="#0b2430"/><stop offset="1" stop-color="#0a2530" stop-opacity="0"/></linearGradient>
    <g id="fw-tire">${tyre}</g>
   </defs>
   <path fill="url(#fw-reflection)" opacity=".77" d="m77 467 534-32-18 30-80 5 43 9-58 1 97 14-109 8 33 10-159 7 183 16-149 9 56 9-101 23 56 15-122 12 50 17-216 1 50-22-81-12 137-18-129-10 65-15-85-14 57-6-93-10 76-12-110-9 63-12-100-12Z"/>
   <path fill="#e48f46" opacity=".6" d="M67 480l210-11 38 5-96 9-67 1 23 8-73 3zm29 30 146-8-57 14zm58 27 127 1-96 6Zm-44 23 80-2-50 8zm224-66 183-10-78 10zm380-66 81-4-29 9 32 6-71 5 33 8-74 4z"/>
   <g class="fw-bob">
    <!-- Towing hawser and floating freight -->
    <path d="M577 298q90 99 154 72" fill="none" stroke="#192f36" stroke-width="10"/>
    <path d="M577 296q90 99 154 72" fill="none" stroke="#e7b576" stroke-width="5" stroke-dasharray="7 1.5"/>
    <g transform="translate(751 382) rotate(7)">${crate}</g>
    <path d="m680 411 53-1 28 6 45-2 33 7-57-1-30 5Z" fill="#d6efce"/>
    <path d="m736 423 46 1 21-4 47 2-35 5-41 5Z" fill="#398f92"/>
    <!-- Mast, pennant and tall funnel -->
    <g fill="none" stroke="#123441" stroke-linejoin="round">
     <path d="M162 161 240 16l199 165M238 55 69 316" stroke-width="2"/>
     <path d="m233 152 7-136m-26 44 51-7m-5 39 52-7" stroke-width="7"/>
     <path d="M154 161 150 88m152 70 19-83" stroke-width="4"/>
    </g>
    <path d="m243 23 52-8 50 18-49 2-55 14Z" fill="#e94023"/><path d="m256 21 10-2-3 24-10 3Z" fill="#ffe6a9"/>
    <circle cx="240" cy="14" r="5" fill="#f6c14d"/>
    <path d="M390 279 414 87l83 5-11 208Z" fill="#173745" stroke="#0a2835" stroke-width="5"/>
    <path d="M406 141l88 6-5 68-92-8Z" fill="#e84e21"/><path d="M406 143l30 2-6 65-33-2Z" fill="#ff912d"/>
    <path d="M407 116l90 7-1 20-92-6z" fill="#fff2c5"/><path d="M467 107l28 3-8 132-34-10z" opacity=".29" fill="#051622"/>
    <path d="M403 105 408 73l100 8-5 32Z" fill="#102e3e"/><path d="M410 75l100 6-3 7-96-5Z" fill="#315466"/>
    <path d="M419 89l-3 11 34 2 2-11Z" fill="#526d70"/>
    <!-- Winch and railings, far side -->
    <path d="m342 292 109-34 106 12 57 41v45l-127-4Z" fill="#b9542b"/>
    <path d="m504 305 3-51 53-3-2 58Z" fill="#183643"/>
    <path d="M473 286q56-69 129-9m-105 5q49-45 104 7" stroke="#5f3528" fill="none" stroke-width="11"/>
    <path d="m544 302 3-44 32-3-2 47M598 316l6-46 30 1-1 45" fill="#254550"/>
    <path d="m362 264 102 4 32 30-31 66-115-6Z" fill="#d85a22"/>
    <path d="M382 265 477 272 475 312 383 311Z" fill="#fff0c6"/>
    <path d="M403 278 448 282" stroke="#1a4148" stroke-width="12" stroke-dasharray="4 5"/>
    <!-- Swept-back cabin: roof, windshield, lit storm door -->
    <path d="M142 154 258 116 384 151 381 229 410 247 421 341 135 329l13-86 16-15Z" fill="#c43c20" stroke="#132e38" stroke-width="6" stroke-linejoin="round"/>
    <path d="m144 161 116-36 7 116-104 13Z" fill="#fff3c8"/>
    <path d="M263 133 380 159 377 239 268 230Z" fill="#dec799"/>
    <path d="M262 227 405 244 420 340l-159-5Z" fill="#b9371c"/>
    <path d="M159 240 263 227l5 116-142-12Z" fill="#ff7e23"/>
    <path d="m152 171 42-12 3 60-37 7Z M205 156l43-12 3 66-42 7Z M277 145l43 10-2 55-39-4Zm55 12 38 8-2 52-37-5Z" fill="#123c49" stroke="#0e2c3e" stroke-width="3"/>
    <path d="m155 175 35-10-31 36ZM212 160l30-8-26 37ZM281 151l33 8-32 28zm56 14 26 5-27 21Z" fill="#78aeaa"/>
    <path d="m156 207 35-34-2 11-32 33zm60-12 27-32 1 9-29 32z" fill="#ecdbb0" opacity=".5"/>
    <path d="m148 231 115-17 131 13-1 12-131-11-116 15Z" fill="#112e3c"/>
    <path d="M124 145 253 103 404 141l-2 19-146-32-127 34Z" fill="#163342"/>
    <path d="M121 139 252 97l154 38-2 11-148-33-134 39Z" fill="#fff4ce"/>
    <path d="M252 97 406 135l-2 11-148-33Z" fill="#d9a769"/>
    <path d="m181 116-1-23 21-5 6 20" fill="#173a45"/>
    <path d="M178 99l-2-9q7-14 24-5l1 9Z" fill="#ffca51"/>
    <path d="m280 242 45 5 1 88-47 2Z" fill="#6d301f" stroke="#ff9b4c" stroke-width="3"/>
    <path d="m288 252 30 4v41l-30-2Z" fill="#163b47"/>
    <path d="m290 254 26 3-26 27Z" fill="#537c78"/>
    <path d="m286 305h10" stroke="#fed681" stroke-width="4"/>
    <ellipse cx="367" cy="287" rx="29" ry="32" fill="#f34b25" stroke="#912f1b" stroke-width="4"/>
    <ellipse cx="367" cy="287" rx="16" ry="18" fill="#83301f"/>
    <path d="m367 262v4m0 42v5m-23-28h5m36 2h5" fill="none" stroke="#fff3c6" stroke-width="14"/>
    <path d="m156 256 99-12M146 270l105-11" stroke="#984328" stroke-width="4"/>
    <g stroke="#122f3c" stroke-width="5" fill="none">
      <path d="M43 316 31 262l42-6 143 25 47 12 138 14 157-25 75 4v37M80 307l-7-51m53 60-4-52m59 58-6-49m42 9 5 48m42-36 3 58m57-56 3 55m73-44 1 46m72-57-4 55m69-68v55m53-52-2 64"/>
      <path d="m36 284 40-5 135 23M409 325l144-20 80 2" stroke-width="3"/>
    </g>
    <path d="M79 308v-31H67v-10h40v10H94v29zm486-18v-20h-11v-10h38v10h-11v22Z" fill="#102b36"/>
    <!-- Sweeping bull nose and working fenders -->
    <path d="M16 294q58-6 143 10 202 53 482 0l-8 70q-20 37-85 73-166 31-438 26-62-48-94-179Z" fill="url(#fw-hull)" stroke="#0c2836" stroke-width="7" stroke-linejoin="round"/>
    <path d="M16 295q58-5 145 10 228 55 480 1l-4 22q-183 51-426 18L27 316Z" fill="#f2b76e"/>
    <path d="M23 304q102 11 149 23 231 51 468 0l-11 41q-234 49-449-4L36 341Z" fill="#c64020"/>
    <path d="M23 304q76-2 159 17l-6 44L36 342Z" fill="#ff7623"/>
    <path d="M37 351l137 31-47 72-19 18Q55 412 37 351Z" fill="#2c5261"/>
    <path d="M642 306 633 369Q602 443 525 450l-346 28 25-125 164 9Z" opacity=".24" fill="#031e2b"/>
    <path d="M77 433q144 24 496-10l-36 32-114 10-308 11Z" fill="#c34022"/>
    <path d="M14 298q57-6 151 13 221 54 475 1M33 343l123 25q235 49 476-2" stroke="#0a2331" stroke-width="16" stroke-linecap="round" fill="none"/>
    <path d="M14 294q55-7 152 14 221 55 474 0M33 340l124 25q234 47 474-3" stroke="#37616b" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M26 299q33 119 77 147l-17 10q-53-52-73-151Z" fill="#0b2633"/>
    <path d="M9 297q4-15 26-8l4 26q-22 5-26-2z" fill="#102938"/>
    <path d="M97 378l31 6-2 8-20 23-10-3 18-21-19-4Zm-25-4 15 3 3 7-5 20-6 3-15-4-3-6 3-19Zm1 8-4 15 8 2 4-15Z" fill="#fff4da" fill-rule="evenodd"/>
    <use xlink:href="#fw-tire" transform="translate(185 385) rotate(9) scale(1.25)"/>
    <use xlink:href="#fw-tire" transform="translate(309 403) rotate(4) scale(1.14)"/>
    <use xlink:href="#fw-tire" transform="translate(441 402) rotate(-5) scale(1.01)"/>
    <use xlink:href="#fw-tire" transform="translate(558 381) rotate(-8) scale(.88)"/>
    <path d="M62 357q55 12 75 11m250 35 13-1m79 0 34-4" stroke="#ffcc85" stroke-width="4"/>
   </g>
   <path fill="#14818a" d="m0 465 76-13 68 18 127-3 65-7 67 4 146-26 85 3 45-16-59 34-64 5-62 11-141 5-53 16-164-10-57-9Z"/>
   <g class="fw-foam" fill="#daf6e3">
    <path d="m5 464 56-6-26-19 25 9-11-26 34 22 12-20 8 9 7 15 25-5 32 18 72-8 39 7 19-7 20 10 91-5-52 10-111 1-21-4-63 10-74-8-52 1Z"/>
    <path d="m403 457 69-9 31-11 17 5 42-18 17 5 22-12 25 4 60-18-28 16 48 2-87 10-40 12-57 5-10 6-17-1-26 7ZM49 483l104-6 40 7-36 2-63-6Zm260 8 62-12 31 4 23-5 44 2-80 6-57 8Zm203-25 82-6 84-19-43 16-59 9Z"/>
    <path d="M24 414l6-6 11 9-6 2zm9-20 9 8-6 2zm89 44 7-12 4 8zm90 69 54 2 44-5-15 8-70-1ZM17 514l58-9 64 3-58 4zm334 18 88-14-46 12zm235-52 57-9-26 9z"/>
   </g>
   `;
  }
})();
