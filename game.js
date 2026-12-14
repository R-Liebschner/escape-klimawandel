/* Escape Room Klimawandel – Spiellogik (Version 3) */
(function(){
'use strict';

var G = window.GAME;
var TOTAL_MIN = 50;
var PEGEL_START = 6.80, PEGEL_END = 9.40;
var STORE_KEY = 'escape-klimawandel-v3';
var VERSION = '3.1';
var FOLGEN = ['Hitze im Sommer (schlecht schlafen, heiße Klassenzimmer)','Trockenheit und Niedrigwasser (Elbe, Garten, Ernte)','Starkregen und Hochwasser','Kranker Wald und Waldbrände','Winter ohne Schnee und Eis','Folgen weit weg (Meeresspiegel, Kippelemente)'];
var FLASH_MS = 4000, FLASH_COOLDOWN = 30000;

var CATS=G.CATS, STATIONS=G.STATIONS, OBJECTS=G.OBJECTS, NOTES=G.NOTES, DOORS=G.DOORS, ROOMS=G.ROOMS, FUNK=G.FUNK, PLAN=G.PLAN, PLAN_CHOICES=G.PLAN_CHOICES;

/* ================= SZENEN ================= */
var SCENE1 = '<svg viewBox="0 0 1000 500" role="img" aria-label="Turmzimmer der Wetterwarte">'+
'<rect width="1000" height="500" fill="#E9DDC7"/>'+
'<path d="M0 0 L280 0 L0 150 Z" fill="#D8C8AC"/><path d="M1000 0 L720 0 L1000 150 Z" fill="#D8C8AC"/>'+
'<rect y="400" width="1000" height="100" fill="#B99A72"/><line x1="0" y1="400" x2="1000" y2="400" stroke="#2B2520" stroke-width="3"/>'+
'<line x1="0" y1="440" x2="1000" y2="440" stroke="#A88A63" stroke-width="2"/><line x1="0" y1="470" x2="1000" y2="470" stroke="#A88A63" stroke-width="2"/>'+
/* Poster */
'<rect x="290" y="70" width="100" height="100" fill="#F7F1E3" stroke="#2B2520" stroke-width="3"/><rect x="300" y="80" width="80" height="12" fill="#2F6B8A"/>'+
'<g stroke="#8A7E6E" stroke-width="3"><line x1="302" y1="104" x2="378" y2="104"/><line x1="302" y1="118" x2="370" y2="118"/><line x1="302" y1="132" x2="378" y2="132"/><line x1="302" y1="146" x2="360" y2="146"/><line x1="302" y1="158" x2="372" y2="158"/></g>'+
/* Fenster */
'<circle cx="500" cy="150" r="92" fill="#8FA3AE" stroke="#2B2520" stroke-width="8"/>'+
'<path d="M412 196 Q460 178 500 192 Q545 208 590 188 L592 222 Q500 246 410 224 Z" fill="#2F6B8A"/>'+
'<g stroke="#F4EDE0" stroke-width="3"><line x1="450" y1="80" x2="440" y2="104"/><line x1="490" y1="70" x2="480" y2="94"/><line x1="535" y1="76" x2="525" y2="100"/><line x1="570" y1="100" x2="560" y2="124"/><line x1="465" y1="130" x2="455" y2="154"/><line x1="545" y1="136" x2="535" y2="160"/></g>'+
'<line x1="408" y1="150" x2="592" y2="150" stroke="#2B2520" stroke-width="5"/><line x1="500" y1="58" x2="500" y2="242" stroke="#2B2520" stroke-width="5"/>'+
/* Thermometer */
'<rect x="618" y="70" width="14" height="132" rx="7" fill="#fff" stroke="#2B2520" stroke-width="3"/><rect x="621" y="128" width="8" height="76" fill="#B5502B"/><circle cx="625" cy="210" r="12" fill="#B5502B" stroke="#2B2520" stroke-width="3"/>'+
'<g stroke="#2B2520" stroke-width="2"><line x1="632" y1="90" x2="640" y2="90"/><line x1="632" y1="115" x2="640" y2="115"/><line x1="632" y1="140" x2="640" y2="140"/><line x1="632" y1="165" x2="640" y2="165"/></g>'+
/* Kalender */
'<rect x="690" y="60" width="80" height="70" fill="#fff" stroke="#2B2520" stroke-width="3"/><rect x="690" y="60" width="80" height="16" fill="#B5502B"/><g fill="#A89F92"><rect x="700" y="84" width="8" height="8"/><rect x="714" y="84" width="8" height="8"/><rect x="728" y="84" width="8" height="8"/><rect x="742" y="84" width="8" height="8"/><rect x="756" y="84" width="8" height="8"/><rect x="700" y="98" width="8" height="8"/><rect x="714" y="98" width="8" height="8"/><rect x="742" y="98" width="8" height="8"/><rect x="756" y="98" width="8" height="8"/><rect x="700" y="112" width="8" height="8"/><rect x="714" y="112" width="8" height="8"/></g><circle cx="732" cy="102" r="8" fill="none" stroke="#B5502B" stroke-width="2"/>'+
/* Regal */
'<rect x="60" y="170" width="180" height="230" fill="#7A5638" stroke="#2B2520" stroke-width="4"/>'+
'<g stroke="#2B2520" stroke-width="4"><line x1="60" y1="228" x2="240" y2="228"/><line x1="60" y1="286" x2="240" y2="286"/><line x1="60" y1="344" x2="240" y2="344"/></g>'+
'<rect x="74" y="186" width="16" height="42" fill="#2F6B8A"/><rect x="94" y="192" width="14" height="36" fill="#B5502B"/><rect x="112" y="182" width="22" height="46" fill="#D9B36C"/><rect x="180" y="246" width="16" height="40" fill="#2F6B8A"/><rect x="200" y="250" width="14" height="36" fill="#6B8F5E"/><rect x="88" y="304" width="18" height="40" fill="#B5502B"/><rect x="110" y="300" width="26" height="44" fill="#3E5C76"/><rect x="160" y="358" width="60" height="42" fill="#D9B36C"/>'+
/* Schreibtisch */
'<rect x="320" y="320" width="310" height="16" fill="#7A5638" stroke="#2B2520" stroke-width="3"/><rect x="336" y="336" width="12" height="64" fill="#2B2520"/><rect x="602" y="336" width="12" height="64" fill="#2B2520"/>'+
'<rect x="470" y="336" width="90" height="30" fill="#8C6644" stroke="#2B2520" stroke-width="3"/><rect x="507" y="347" width="16" height="6" rx="3" fill="#D9B36C"/>'+
'<path d="M324 290 L350 290 L348 320 L326 320 Z" fill="rgba(255,255,255,.7)" stroke="#2B2520" stroke-width="2"/><g stroke="#2B2520" stroke-width="1.5"><line x1="327" y1="300" x2="334" y2="300"/><line x1="327" y1="308" x2="334" y2="308"/></g>'+
'<circle cx="385" cy="288" r="28" fill="#F4EDE0" stroke="#2B2520" stroke-width="4"/><line x1="385" y1="288" x2="370" y2="272" stroke="#B5502B" stroke-width="3"/><rect x="378" y="314" width="14" height="6" fill="#2B2520"/>'+
'<rect x="440" y="290" width="70" height="30" rx="4" fill="#3E4A52" stroke="#2B2520" stroke-width="3"/><line x1="500" y1="290" x2="514" y2="248" stroke="#2B2520" stroke-width="3"/><circle cx="458" cy="305" r="6" fill="#D9B36C"/>'+
'<path d="M545 296 L580 296 L576 320 L549 320 Z" fill="#fff" stroke="#2B2520" stroke-width="3"/><path d="M580 302 Q592 304 588 314 Q584 318 577 316" fill="none" stroke="#2B2520" stroke-width="3"/>'+
/* Ofen */
'<rect x="680" y="200" width="120" height="200" rx="8" fill="#C9D6CF" stroke="#2B2520" stroke-width="4"/>'+
'<g stroke="#2B2520" stroke-width="2"><line x1="680" y1="250" x2="800" y2="250"/><line x1="680" y1="300" x2="800" y2="300"/><line x1="740" y1="200" x2="740" y2="300"/></g>'+
'<rect x="705" y="320" width="70" height="44" fill="#2B2520"/><path d="M720 356 Q730 336 740 356 Q750 336 760 356" fill="none" stroke="#E8743B" stroke-width="4"/>'+
'<path d="M712 198 L716 172 Q740 160 764 172 L768 198 Z" fill="#6B7C86" stroke="#2B2520" stroke-width="3"/><path d="M764 180 L784 170" stroke="#2B2520" stroke-width="4"/><path d="M724 170 Q740 154 756 170" fill="none" stroke="#2B2520" stroke-width="3"/>'+
/* Tür */
'<rect x="860" y="150" width="100" height="250" fill="#7A5638" stroke="#2B2520" stroke-width="4"/><rect x="874" y="166" width="72" height="90" fill="none" stroke="#2B2520" stroke-width="2"/><rect x="926" y="262" width="22" height="34" rx="3" fill="#2B2520"/><circle cx="937" cy="272" r="3" fill="#E8743B"/>'+
'</svg>';

function scene2(){
  var wy = 470 - Math.round(frac()*110);
  return '<svg viewBox="0 0 1000 500" role="img" aria-label="Messlabor im Erdgeschoss, auf dem Boden steht Wasser">'+
  '<rect width="1000" height="500" fill="#DCD3C3"/><rect y="400" width="1000" height="100" fill="#A9A08F"/><line x1="0" y1="400" x2="1000" y2="400" stroke="#2B2520" stroke-width="3"/>'+
  '<rect x="60" y="70" width="180" height="160" fill="#8FA3AE" stroke="#2B2520" stroke-width="6"/><line x1="150" y1="70" x2="150" y2="230" stroke="#2B2520" stroke-width="4"/>'+
  '<g stroke="#F4EDE0" stroke-width="3"><line x1="90" y1="90" x2="82" y2="110"/><line x1="125" y1="120" x2="117" y2="140"/><line x1="180" y1="95" x2="172" y2="115"/><line x1="210" y1="150" x2="202" y2="170"/><line x1="100" y1="170" x2="92" y2="190"/></g>'+
  '<rect x="80" y="270" width="140" height="70" rx="6" fill="#E9EEF1" stroke="#2B2520" stroke-width="3"/><g stroke="#2B2520" stroke-width="3"><line x1="104" y1="276" x2="104" y2="334"/><line x1="128" y1="276" x2="128" y2="334"/><line x1="152" y1="276" x2="152" y2="334"/><line x1="176" y1="276" x2="176" y2="334"/><line x1="200" y1="276" x2="200" y2="334"/></g>'+
  /* Foto, Regal mit Kaffeemaschine */
  '<rect x="270" y="110" width="90" height="70" fill="#fff" stroke="#2B2520" stroke-width="3"/><rect x="276" y="116" width="78" height="58" fill="#EEF2F4"/><circle cx="300" cy="160" r="8" fill="#3E4A52"/><circle cx="330" cy="156" r="6" fill="#3E4A52"/><circle cx="300" cy="160" r="14" fill="none" stroke="#B99A72" stroke-width="2"/>'+
  '<rect x="266" y="252" width="104" height="8" fill="#7A5638" stroke="#2B2520" stroke-width="2"/><rect x="296" y="206" width="40" height="46" rx="4" fill="#3E4A52" stroke="#2B2520" stroke-width="2"/><rect x="304" y="232" width="18" height="18" fill="#C9D6CF" stroke="#2B2520" stroke-width="1.5"/><rect x="326" y="210" width="10" height="10" fill="#F6D77A"/>'+
  '<g stroke="#2B2520" stroke-width="3"><rect x="272" y="290" width="26" height="110" fill="#F2E6B8" transform="rotate(-6 285 345)"/><rect x="300" y="290" width="26" height="110" fill="#F7F1DA" transform="rotate(-4 313 345)"/><rect x="328" y="290" width="26" height="110" fill="#F2E6B8" transform="rotate(-2 341 345)"/></g>'+
  '<rect x="390" y="320" width="380" height="16" fill="#5E6B73" stroke="#2B2520" stroke-width="3"/><rect x="404" y="336" width="12" height="64" fill="#2B2520"/><rect x="744" y="336" width="12" height="64" fill="#2B2520"/>'+
  '<rect x="397" y="304" width="56" height="16" rx="2" fill="#2F6B8A" stroke="#2B2520" stroke-width="2"/><line x1="425" y1="304" x2="425" y2="320" stroke="#F4EDE0" stroke-width="2"/>'+
  '<rect x="420" y="130" width="190" height="140" rx="8" fill="#1E2328" stroke="#2B2520" stroke-width="4"/><rect x="505" y="270" width="20" height="30" fill="#2B2520"/><rect x="470" y="300" width="90" height="10" fill="#2B2520"/>'+
  '<polyline points="436,250 452,232 476,232 508,170 556,170 590,150" fill="none" stroke="#E8743B" stroke-width="4"/>'+
  '<rect x="630" y="306" width="110" height="14" fill="#7A5638" stroke="#2B2520" stroke-width="3"/><circle cx="685" cy="285" r="18" fill="#2F6B8A"/><path d="M675 280 Q683 270 692 282 Q686 292 676 288 Z" fill="#6B8F5E"/>'+
  '<path d="M640 306 L640 270 Q640 226 685 226 Q730 226 730 270 L730 306" fill="rgba(255,255,255,.35)" stroke="#2B2520" stroke-width="3"/>'+
  '<line x1="685" y1="150" x2="685" y2="185" stroke="#2B2520" stroke-width="3"/><path d="M665 200 L705 200 L695 185 L675 185 Z" fill="#D9B36C" stroke="#2B2520" stroke-width="3"/>'+
  '<rect x="760" y="50" width="210" height="140" fill="#F4EDE0" stroke="#2B2520" stroke-width="4"/>'+
  '<path d="M790 80 Q810 70 830 84 Q824 110 806 114 Q790 104 790 80 Z" fill="#C9D6CF"/><path d="M850 74 Q900 66 940 84 Q930 104 890 104 Q860 98 850 74 Z" fill="#C9D6CF"/><path d="M820 124 Q840 120 846 146 Q832 176 822 160 Z" fill="#C9D6CF"/><path d="M900 120 Q930 118 940 140 Q920 168 900 150 Z" fill="#C9D6CF"/>'+
  '<g fill="#B5502B"><circle cx="812" cy="84" r="6"/><circle cx="870" cy="76" r="6"/><circle cx="912" cy="86" r="6"/><circle cx="834" cy="140" r="6"/><circle cx="928" cy="146" r="6"/></g>'+
  '<rect x="820" y="222" width="104" height="178" fill="#7A5638" stroke="#2B2520" stroke-width="4"/><rect x="896" y="300" width="22" height="34" rx="3" fill="#2B2520"/><circle cx="907" cy="310" r="3" fill="#E8743B"/>'+
  '<rect x="935" y="210" width="60" height="190" fill="#8FA0A8" stroke="#2B2520" stroke-width="3"/><g stroke="#2B2520" stroke-width="2"><line x1="945" y1="226" x2="985" y2="226"/><line x1="945" y1="234" x2="985" y2="234"/></g><rect x="980" y="300" width="6" height="20" fill="#2B2520"/>'+
  '<rect x="0" y="'+wy+'" width="1000" height="'+(500-wy)+'" fill="#2F6B8A" opacity=".55"/>'+
  '</svg>';
}

var SCENE3 = '<svg viewBox="0 0 1000 500" role="img" aria-label="Bootsschuppen mit Boot, Solarpanel, Wetterkarte, Rettungsring und Tor">'+
'<rect width="1000" height="500" fill="#C9A97A"/>'+
'<g stroke="#A88758" stroke-width="2"><line x1="0" y1="60" x2="1000" y2="60"/><line x1="0" y1="120" x2="1000" y2="120"/><line x1="0" y1="180" x2="1000" y2="180"/><line x1="0" y1="240" x2="1000" y2="240"/><line x1="0" y1="300" x2="1000" y2="300"/><line x1="0" y1="360" x2="1000" y2="360"/></g>'+
'<rect y="430" width="1000" height="70" fill="#8C7356"/>'+
/* Solarpanel */
'<rect x="60" y="80" width="160" height="90" fill="#1F3B5A" stroke="#2B2520" stroke-width="4"/><g stroke="#6E8FB0" stroke-width="2"><line x1="100" y1="80" x2="100" y2="170"/><line x1="140" y1="80" x2="140" y2="170"/><line x1="180" y1="80" x2="180" y2="170"/><line x1="60" y1="110" x2="220" y2="110"/><line x1="60" y1="140" x2="220" y2="140"/></g>'+
'<path d="M140 170 Q140 200 170 210" fill="none" stroke="#2B2520" stroke-width="3"/><rect x="165" y="205" width="22" height="30" rx="4" fill="#F6D77A" stroke="#2B2520" stroke-width="2"/>'+
/* Wetterkarte */
'<rect x="260" y="70" width="120" height="120" fill="#F4EDE0" stroke="#2B2520" stroke-width="3"/><path d="M280 95 Q300 82 330 92 Q360 100 360 130 Q350 168 312 170 Q282 166 278 135 Z" fill="#B5502B"/><path d="M300 110 Q318 104 334 114 Q338 136 318 146 Q300 142 300 110 Z" fill="#7A2E14"/><rect x="268" y="176" width="104" height="8" fill="#B5502B"/>'+
/* Rettungsring */
'<circle cx="450" cy="130" r="44" fill="none" stroke="#E8743B" stroke-width="22"/><g stroke="#fff" stroke-width="22"><path d="M450 86 A44 44 0 0 1 481 99" fill="none"/><path d="M494 130 A44 44 0 0 1 481 161" fill="none"/><path d="M450 174 A44 44 0 0 1 419 161" fill="none"/><path d="M406 130 A44 44 0 0 1 419 99" fill="none"/></g><rect x="436" y="176" width="28" height="18" fill="#fff" stroke="#2B2520" stroke-width="2"/>'+
/* Fenster */
'<rect x="520" y="70" width="140" height="110" fill="#8FA3AE" stroke="#2B2520" stroke-width="5"/><rect x="524" y="140" width="132" height="36" fill="#6E5A3A"/><line x1="590" y1="70" x2="590" y2="180" stroke="#2B2520" stroke-width="3"/>'+
/* Seil */
'<circle cx="730" cy="115" r="26" fill="none" stroke="#B99A72" stroke-width="8"/><circle cx="730" cy="115" r="14" fill="none" stroke="#9C7A4E" stroke-width="6"/><line x1="730" y1="80" x2="730" y2="89" stroke="#2B2520" stroke-width="3"/>'+
/* Regentonne */
'<rect x="62" y="300" width="88" height="130" rx="12" fill="#3D6E4E" stroke="#2B2520" stroke-width="4"/><g stroke="#2B2520" stroke-width="3"><line x1="62" y1="330" x2="150" y2="330"/><line x1="62" y1="400" x2="150" y2="400"/></g><rect x="66" y="294" width="80" height="10" fill="#2F6B8A"/><rect x="88" y="340" width="40" height="30" fill="#F4EDE0" stroke="#2B2520" stroke-width="2"/>'+
/* Kanister */
'<path d="M200 365 L250 365 L258 375 L258 430 L200 430 Z" fill="#C0392B" stroke="#2B2520" stroke-width="3"/><rect x="236" y="352" width="14" height="14" fill="#2B2520"/><path d="M210 380 L248 420 M248 380 L210 420" stroke="#7A2E14" stroke-width="3"/>'+
/* Boot */
'<path d="M330 360 L720 360 L680 440 L370 440 Z" fill="#7A5638" stroke="#2B2520" stroke-width="4"/><line x1="350" y1="380" x2="702" y2="380" stroke="#5A3E26" stroke-width="3"/><rect x="690" y="330" width="30" height="40" rx="4" fill="#3E4A52" stroke="#2B2520" stroke-width="3"/>'+
/* Werkbank */
'<rect x="740" y="330" width="140" height="14" fill="#7A5638" stroke="#2B2520" stroke-width="3"/><rect x="750" y="344" width="10" height="86" fill="#2B2520"/><rect x="860" y="344" width="10" height="86" fill="#2B2520"/><rect x="770" y="314" width="40" height="16" fill="#9AA5A0" stroke="#2B2520" stroke-width="2"/><rect x="820" y="318" width="22" height="12" fill="#F6D77A" stroke="#2B2520" stroke-width="1.5"/>'+
/* Tor */
'<rect x="890" y="140" width="100" height="290" fill="#6B4A2E" stroke="#2B2520" stroke-width="4"/><line x1="940" y1="140" x2="940" y2="430" stroke="#2B2520" stroke-width="3"/><path d="M890 140 L990 430 M990 140 L890 430" stroke="#5A3E26" stroke-width="4"/>'+
/* Wasser */
'<rect x="0" y="445" width="1000" height="55" fill="#2F6B8A" opacity=".6"/>'+
'</svg>';

var SCENE4 = '<svg viewBox="0 0 1000 500" role="img" aria-label="Pegelhäuschen an der Elbe mit Kühlbox, Laptop und Fenster mit Pegellatte">'+
'<rect width="1000" height="500" fill="#E2E6DF"/><rect y="400" width="1000" height="100" fill="#9C8C74"/><line x1="0" y1="400" x2="1000" y2="400" stroke="#2B2520" stroke-width="3"/>'+
'<rect x="700" y="60" width="260" height="220" fill="#8FA3AE" stroke="#2B2520" stroke-width="6"/><rect x="706" y="190" width="248" height="84" fill="#2F6B8A"/>'+
'<rect x="810" y="80" width="22" height="190" fill="#F4EDE0" stroke="#2B2520" stroke-width="2"/><g stroke="#2B2520" stroke-width="2"><line x1="810" y1="110" x2="832" y2="110"/><line x1="810" y1="140" x2="832" y2="140"/><line x1="810" y1="170" x2="832" y2="170"/><line x1="810" y1="200" x2="832" y2="200"/><line x1="810" y1="230" x2="832" y2="230"/></g>'+
'<text x="840" y="114" font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="#B5502B">9,40 m</text>'+
'<rect x="380" y="320" width="360" height="16" fill="#7A5638" stroke="#2B2520" stroke-width="3"/><rect x="396" y="336" width="12" height="64" fill="#2B2520"/><rect x="712" y="336" width="12" height="64" fill="#2B2520"/>'+
'<rect x="480" y="230" width="140" height="90" rx="6" fill="#3E4A52" stroke="#2B2520" stroke-width="3"/><rect x="490" y="240" width="120" height="66" fill="#E8EEF1"/><polyline points="498,298 528,282 558,266 588,250 604,242" fill="none" stroke="#B5502B" stroke-width="3"/>'+
'<rect x="160" y="300" width="160" height="100" rx="10" fill="#D9E8EE" stroke="#2B2520" stroke-width="4"/><rect x="150" y="286" width="180" height="24" rx="6" fill="#2F6B8A" stroke="#2B2520" stroke-width="4"/><rect x="220" y="272" width="40" height="14" rx="4" fill="#2B2520"/>'+
'</svg>';

var CURVE_SVG = '<svg viewBox="0 0 420 220" role="img" aria-label="Erwärmungskurve von Wasser: A steigend bis 0 Grad, B waagerecht bei 0 Grad, C steigend bis 100 Grad, D lange waagerecht bei 100 Grad, E steigend"><rect width="420" height="220" fill="#F4EDE0"/>'+
'<line x1="40" y1="10" x2="40" y2="190" stroke="#2B2520" stroke-width="2"/><line x1="40" y1="190" x2="410" y2="190" stroke="#2B2520" stroke-width="2"/>'+
'<text x="8" y="16" font-size="12" font-family="Inter,sans-serif" fill="#2B2520">ϑ in °C</text><text x="350" y="210" font-size="12" font-family="Inter,sans-serif" fill="#2B2520">t in min</text>'+
'<text x="14" y="164" font-size="11" font-family="Inter,sans-serif" fill="#6B5F55">0</text><text x="8" y="54" font-size="11" font-family="Inter,sans-serif" fill="#6B5F55">100</text>'+
'<line x1="36" y1="160" x2="410" y2="160" stroke="#D8CBB5" stroke-dasharray="4 4"/><line x1="36" y1="50" x2="410" y2="50" stroke="#D8CBB5" stroke-dasharray="4 4"/>'+
'<polyline points="45,182 75,160 120,160 190,50 340,50 380,28" fill="none" stroke="#B5502B" stroke-width="4" stroke-linejoin="round"/>'+
'<g font-size="15" font-weight="700" font-family="Inter,sans-serif" fill="#2F6B8A"><text x="52" y="160">A</text><text x="92" y="150">B</text><text x="160" y="110">C</text><text x="258" y="42">D</text><text x="364" y="58">E</text></g></svg>';

var TABLE_HTML = '<table class="tbl"><tr><th>ΔT in K</th><td>2</td><td>4</td><td>6</td><td>8</td></tr><tr><th>Q in kJ</th><td>4,2</td><td>8,4</td><td>12,6</td><td>16,8</td></tr></table><p style="margin:0 0 12px;font-size:15px">Masse der Flüssigkeit: m = 0,5 kg</p>';

function sceneFor(room){ return room===1?SCENE1:room===2?scene2():room===3?SCENE3:SCENE4; }

/* ================= ZUSTAND ================= */
var S = load() || fresh();
function fresh(){ return {v:3, name:'', started:false, start:0, room:1, view:'game', items:{}, seen:{}, unl:{}, notes:[], keys:{}, doors:{}, plan:null, planNote:'', escaped:false, escTime:0, timeUpSeen:false, funk:'start'}; }
function load(){ try{ var s=localStorage.getItem(STORE_KEY); return s?JSON.parse(s):null; }catch(e){ return null; } }
function save(){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(S)); }catch(e){} }
function it(id){ if(!S.items[id]) S.items[id]={st:'open',tries:0,hint:false,v:0}; return S.items[id]; }
function cur(q){ var r=it(q.id), all=[q].concat(q.variants||[]), k=(r.v||0)%all.length; if(k===0) return q; var o={}, a; for(a in q) o[a]=q[a]; var w=all[k]; for(a in w) o[a]=w[a]; return o; }

/* ================= HILFEN ================= */
function $(sel,root){ return (root||document).querySelector(sel); }
function esc(t){ return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
function fmt(n,d){ return n.toLocaleString('de-DE',{minimumFractionDigits:d,maximumFractionDigits:d}); }
function parseNum(str){
  var s=String(str).trim().replace(/\s/g,'').replace(/[−–]/g,'-').replace(/[^0-9,.\-]/g,'');
  if(!s) return NaN;
  if(s.indexOf(',')>=0 && s.indexOf('.')>=0){ s=s.replace(/\./g,'').replace(',','.'); }
  else if(s.indexOf(',')>=0){ s=s.replace(',','.'); }
  else if(/^\-?\d{1,3}(\.\d{3})+$/.test(s)){ s=s.replace(/\./g,''); }
  return parseFloat(s);
}
function normWord(t){ return String(t).toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9]/g,''); }
function clozeOk(input, accept){
  var raw=String(input).trim(); if(!raw) return false;
  return accept.some(function(a){
    if(/^-?\d+([.,]\d+)?$/.test(a)){ var m=raw.replace(/[−–]/g,'-').replace(/\s/g,'').match(/-?\d+([.,]\d+)?/); return !!m && Math.abs(parseFloat(m[0].replace(',','.'))-parseFloat(a.replace(',','.')))<1e-9; }
    var t=normWord(raw), n=normWord(a);
    return t===n || (t.indexOf(n)>=0 && t.length<=n.length+5);
  });
}
function elapsedMs(){ if(!S.started) return 0; var end=S.escaped?S.escTime:Date.now(); return Math.max(0,end-S.start); }
function frac(){ return Math.min(1, elapsedMs()/(TOTAL_MIN*60000)); }
function pegel(){ return PEGEL_START + (PEGEL_END-PEGEL_START)*frac(); }
function minutesLeft(){ return Math.max(0, Math.ceil((TOTAL_MIN*60000-elapsedMs())/60000)); }
function stationsOf(room){ return STATIONS.filter(function(s){return s.room===room;}); }
function objectsOf(room){ return OBJECTS.filter(function(o){return o.room===room;}); }
function findStation(id){ return STATIONS.filter(function(s){return s.id===id;})[0]; }
function stationDone(s){ return s.items.every(function(q){ return it(q.id).st==='ok'; }); }
function itemPoints(q){ var r=it(q.id); if(r.st!=='ok') return 0; if(r.tries===0) return r.hint?1:2; if(r.tries===1) return 1; return 0; }
function rewardText(s){ var r=s.reward; return r.kind==='sym'? r.sym+' '+r.val : r.val; }
function addNote(id){ if(S.notes.indexOf(id)<0){ S.notes.push(id); save(); return true; } return false; }
function funk(key){ S.funk=key; save(); }

/* ================= RENDERING ================= */
var app=document.getElementById('app'), modalRoot=document.getElementById('modal-root'), tick=null, flashTimer=null, flashReady=0;

function render(){
  if(!S.started){ renderIntro(); return; }
  if(S.view==='eval'){ renderEval(); return; }
  if(S.view==='escape'){ renderEscape(); return; }
  renderGame();
}

function renderIntro(){
  app.innerHTML =
  '<div class="screen"><div class="sheet">'+
   '<span class="kicker">Escape Room Klimawandel · Physik Klasse 8</span>'+
   '<h1>Die alte Wetterwarte</h1>'+
   '<p>Seit Tagen regnet es in Dresden ohne Pause. Du besuchst die alte Wetterwarte am Elbufer – da fällt hinter dir die Tür ins Schloss. Unten steigt die Elbe.</p>'+
   '<div class="radio-msg"><div class="avatar" aria-hidden="true">W</div><div><div class="who">Dr. Weber, Meteorologin · per Funk</div>'+
   '„Hörst du mich? Wenn der Pegel <b>9,40 m</b> erreicht, steht die Wetterwarte unter Wasser – so hoch wie beim Hochwasser 2002. Du hast etwa <b>'+TOTAL_MIN+' Minuten</b>, um durch drei Räume nach draußen zu kommen. Alles, was du dabei lernst, landet in deinem Logbuch.“</div></div>'+
   '<div class="rules">'+
    '<div class="rule"><b>Entdecken</b>Nichts ist markiert. Tippe auf alles, was dir auffällt. Manches ist eine Aufgabe, manches ein Hinweis – und manches gar nichts.</div>'+
    '<div class="rule"><b>Erst lesen</b>Jede Aufgabe beginnt mit einem Klimawissen-Text. Lies ihn gut – danach wird er abgefragt.</div>'+
    '<div class="rule"><b>Notizbuch</b>Hinweise landen im Notizbuch. Du brauchst sie für Schlösser und Rechnungen. Fehler? Dann kommt eine neue, ähnliche Frage.</div>'+
   '</div>'+
   '<label class="field" for="nm">Dein Name (erscheint auf deinem Logbuch)</label>'+
   '<input class="text" id="nm" autocomplete="off" value="'+esc(S.name)+'">'+
   '<div class="actions" style="margin-top:22px"><button class="btn rust" id="go">Los geht’s – Zeit läuft</button></div>'+
  '</div></div>';
  $('#go').onclick=function(){ S.name=$('#nm').value.trim(); S.started=true; S.start=Date.now(); S.view='game'; funk('start'); save(); render(); startTick(); };
}

function pegelHTML(){
  var f=frac(), left=minutesLeft();
  var txt = S.escaped ? 'Du bist entkommen!' : (left>0 ? 'noch ca. '+left+' Min.' : 'Zeit abgelaufen');
  return '<aside class="pegel" aria-label="Pegel der Elbe"><span class="lbl">Pegel Elbe</span>'+
    '<div class="tube" aria-hidden="true" style="--f:'+(18+f*74)+'%"><div class="fill"></div><div class="mark"></div></div>'+
    '<span class="val">'+fmt(pegel(),2)+' m</span>'+
    '<span class="sub">Bei <b style="color:var(--rust)">9,40 m</b> flutet das Wasser die Warte.</span>'+
    '<span class="left" id="left">'+txt+'</span></aside>';
}

function invHTML(room){
  var st=stationsOf(room);
  var h='<div class="inv"><span class="lbl">Fundstücke</span>';
  st.forEach(function(s){ var d=stationDone(s); h+='<span class="slot'+(d?' got':'')+'">'+(d?esc(rewardText(s)):'?')+'</span>'; });
  if(room===1 && S.keys.key) h+='<span class="slot got small">Schlüssel</span>';
  return h+'</div>';
}

function hsStyle(hs){ return 'left:'+(hs.x-hs.w/2)+'%;top:'+(hs.y-hs.h/2)+'%;width:'+hs.w+'%;height:'+hs.h+'%'; }

function renderGame(){
  var room=S.room, R=ROOMS[room];
  var logCount=STATIONS.filter(function(s){return s.log && stationDone(s);}).length;
  var h='<div class="game">'+pegelHTML()+'<div class="main">'+
   '<div class="topbar"><div><div class="room-kicker">'+R.kicker+'</div><h1>'+R.title+'</h1></div>'+
   '<div class="tools">'+
    (room<4?'<button class="btn small" id="b-flash">Taschenlampe</button>':'')+
    '<button class="btn small" id="b-notes">Notizbuch <span class="badge">'+S.notes.length+'</span></button>'+
    '<button class="btn small" id="b-log">Logbuch <span class="badge">'+logCount+'</span></button>'+
    (S.escaped?'<button class="btn small" id="b-eval">Auswertung</button>':'')+
    '<button class="btn small" id="b-menu">Menü</button></div></div>'+
   '<div class="scene" id="scene">'+sceneFor(room);
  if(room===4){
    stationsOf(4).forEach(function(s){ var d=stationDone(s);
      h+='<button class="hot'+(d?' done':'')+'" style="left:'+s.hs.x+'%;top:'+s.hs.y+'%" data-st="'+s.id+'" aria-label="'+esc(s.label)+'"><span class="dot">'+(d?'✓':'?')+'</span><span class="tag">'+esc(s.label)+'</span></button>'; });
  } else {
    objectsOf(room).forEach(function(o){ h+='<button class="hs" style="'+hsStyle(o.hs)+'" data-ob="'+o.id+'" aria-label="'+esc(o.label)+'"></button>'; });
    stationsOf(room).forEach(function(s){ if(!s.hs) return; var d=stationDone(s);
      h+='<button class="hs" style="'+hsStyle(s.hs)+'" data-st="'+s.id+'" aria-label="'+esc(s.label)+(d?' (gelöst)':'')+'">'+(d?'<span class="ok">✓</span>':'')+'</button>'; });
    var D=DOORS[room];
    if(D) h+='<button class="hot lock'+(S.doors[room]?' done':'')+'" style="left:'+D.x+'%;top:'+D.y+'%" id="door" aria-label="'+D.label+'"><span class="dot">'+lockIcon()+'</span><span class="tag">'+D.label+'</span></button>';
  }
  h+='<div class="toast" id="toast" role="status"></div></div>';
  h+='<div class="funk"><div class="avatar" aria-hidden="true">W</div><div class="txt"><div class="who">Dr. Weber · per Funk</div>'+(FUNK[S.funk]||FUNK.start)+'</div>'+
    (room===4?'<button class="btn small" id="b-back">Zurück zum Ergebnis</button>':invHTML(room))+'</div>';
  h+='</div></div>';
  app.innerHTML=h;
  app.querySelectorAll('[data-st]').forEach(function(b){ b.onclick=function(e){ e.stopPropagation(); openStation(b.getAttribute('data-st')); }; });
  app.querySelectorAll('[data-ob]').forEach(function(b){ b.onclick=function(e){ e.stopPropagation(); openObject(b.getAttribute('data-ob')); }; });
  if($('#door')) $('#door').onclick=function(e){ e.stopPropagation(); openDoor(); };
  $('#scene').onclick=function(){ toast('Hier ist nichts Besonderes.'); };
  if($('#b-flash')){ var fb=$('#b-flash'); fb.onclick=flash; if(Date.now()<flashReady){ fb.disabled=true; setTimeout(function(){ if(fb) fb.disabled=false; }, flashReady-Date.now()); } }
  $('#b-notes').onclick=openNotes;
  $('#b-log').onclick=openLog;
  $('#b-menu').onclick=openMenu;
  if($('#b-eval')) $('#b-eval').onclick=function(){ S.view='eval'; save(); render(); };
  if($('#b-back')) $('#b-back').onclick=function(){ S.view='escape'; save(); render(); };
}
function lockIcon(){ return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'; }

var toastT=null;
function toast(msg){ var t=$('#toast'); if(!t) return; t.textContent=msg; t.classList.add('show'); clearTimeout(toastT); toastT=setTimeout(function(){ if(t) t.classList.remove('show'); },1400); }
function flash(){
  var sc=$('#scene'); if(!sc) return;
  sc.classList.add('flash'); flashReady=Date.now()+FLASH_COOLDOWN;
  var fb=$('#b-flash'); if(fb) fb.disabled=true;
  clearTimeout(flashTimer); flashTimer=setTimeout(function(){ var s2=$('#scene'); if(s2) s2.classList.remove('flash'); }, FLASH_MS);
  setTimeout(function(){ var b=$('#b-flash'); if(b) b.disabled=false; }, FLASH_COOLDOWN);
}

/* ================= MODAL ================= */
function openModal(html, onClose){
  modalRoot.innerHTML='<div class="backdrop" role="dialog" aria-modal="true"><div class="modal"><button class="close" aria-label="Schließen">×</button>'+html+'</div></div>';
  var close=function(){ modalRoot.innerHTML=''; if(onClose) onClose(); else render(); };
  $('.close',modalRoot).onclick=close;
  $('.backdrop',modalRoot).addEventListener('click',function(e){ if(e.target.classList.contains('backdrop')) close(); });
}
function closeModal(){ modalRoot.innerHTML=''; render(); }

/* ================= OBJEKTE ================= */
function openObject(id){
  var o=OBJECTS.filter(function(x){return x.id===id;})[0];
  var h='<span class="kicker">Untersuchen</span><h2>'+esc(o.title)+'</h2>';
  if(o.needs && !S.keys[o.needs]){
    openModal(h+'<p>'+esc(o.lockedText)+'</p><div class="actions"><button class="btn primary" id="ok">Weitersuchen</button></div>');
    $('#ok',modalRoot).onclick=closeModal; return;
  }
  if(o.funk) h+='<div class="radio-msg"><div class="avatar" aria-hidden="true">W</div><div><div class="who">Dr. Weber · per Funk</div>'+(FUNK[S.funk]||FUNK.start)+'<br><br>'+esc(o.text)+'</div></div>';
  else h+= o.html ? '<div>'+o.text+'</div>' : '<p>'+esc(o.text)+'</p>';
  if(o.choices){
    h+='<div class="opts">'+o.choices.map(function(c,i){ return '<button class="opt" data-c="'+i+'">'+esc(c.label)+'</button>'; }).join('')+'</div><div id="fb"></div>';
  }
  var isNew=false;
  if(o.note){ isNew=addNote(o.note); h+='<div class="fb hint"><b>'+(isNew?'Neu im Notizbuch:':'Steht schon in deinem Notizbuch:')+'</b> '+esc(NOTES[o.note].t)+'</div>'; }
  h+='<div class="actions"><button class="btn primary" id="ok">Zurück</button></div>';
  openModal(h);
  $('#ok',modalRoot).onclick=closeModal;
  if(o.choices) modalRoot.querySelectorAll('[data-c]').forEach(function(b){ b.onclick=function(){
    var c=o.choices[+b.getAttribute('data-c')];
    if(c.station){ modalRoot.innerHTML=''; openStation(c.station); }
    else $('#fb',modalRoot).innerHTML='<div class="fb no">'+esc(c.text)+'</div>';
  }; });
}

function openNotes(){
  var h='<span class="kicker">Deine Hinweise</span><h2>Notizbuch</h2>';
  if(!S.notes.length) h+='<p>Noch leer. Untersuche die Räume – manche Dinge enthalten wichtige Hinweise.</p>';
  S.notes.forEach(function(id){ var n=NOTES[id]; h+='<div class="logcard"><h3>'+esc(n.t)+'</h3><p>'+esc(n.x)+'</p></div>'; });
  var found=STATIONS.filter(function(s){ return s.room<4 && stationDone(s); });
  if(found.length){ h+='<h3 style="margin-top:18px">Fundstücke</h3><div class="inv">'+found.map(function(s){ return '<span class="slot got wide">'+esc(s.label)+': <b>'+esc(rewardText(s))+'</b></span>'; }).join('')+'</div>'; }
  openModal(h);
}

/* ================= STATIONEN ================= */
function openStation(id){
  var s=findStation(id);
  if(s.pw && !S.unl[s.id]){ askPw(s); return; }
  if(!S.seen[s.id] && s.info){ showInfo(s,true); return; }
  var idx=-1;
  for(var i=0;i<s.items.length;i++){ if(it(s.items[i].id).st!=='ok'){ idx=i; break; } }
  var prog='<div class="progress" aria-hidden="true">'+s.items.map(function(q,i){ var r=it(q.id); return '<span class="'+(r.st==='ok'?(r.tries?'rev':'ok'):i===idx?'cur':'')+'"></span>'; }).join('')+'</div>';
  var head='<span class="kicker">'+(s.room===4?'Bonusraum':esc(s.label))+'</span><h2>'+esc(s.title)+'</h2>'+prog;
  if(idx===-1){ showReward(s, head); return; }
  var q=cur(s.items[idx]);
  var h=head+(s.room===4&&idx===0?'<div class="story">'+esc(s.story)+'</div>':'')+
    '<div class="kicker" style="color:var(--muted)">Frage '+(idx+1)+' von '+s.items.length+'</div>'+itemHTML(q,s);
  openModal(h);
  wireItem(s,q);
}

function askPw(s){
  openModal('<span class="kicker">Gesperrt</span><h2>'+esc(s.title)+'</h2><p>'+esc(s.pwText)+'</p>'+
   '<div class="numrow"><input id="pw" autocomplete="off" aria-label="Passwort" placeholder="Passwort"></div><div id="fb"></div>'+
   '<div class="actions"><button class="btn primary" id="go">Entsperren</button></div>');
  var go=function(){ var v=$('#pw',modalRoot).value.trim().replace(/\s/g,'');
    if(v===s.pw){ S.unl[s.id]=true; save(); openStation(s.id); }
    else $('#fb',modalRoot).innerHTML='<div class="fb no">Falsches Passwort. Vielleicht hat es jemand irgendwo im Labor notiert?</div>'; };
  $('#go',modalRoot).onclick=go; $('#pw',modalRoot).addEventListener('keydown',function(e){ if(e.key==='Enter') go(); }); $('#pw',modalRoot).focus();
}

function showInfo(s, first){
  openModal('<span class="kicker">'+esc(s.label)+'</span><h2>'+esc(s.title)+'</h2><div class="story">'+esc(s.story)+'</div>'+
    '<div class="climate"><span class="kicker">Klimawissen</span><p>'+esc(s.info)+'</p></div>'+
    (first?'<p class="small-note">Lies den Text genau. Gleich wird er abgefragt.</p>':'')+
    '<div class="actions"><button class="btn primary" id="go">'+(first?'Gelesen – weiter zur Aufgabe':'Zurück zur Aufgabe')+'</button></div>');
  $('#go',modalRoot).onclick=function(){ S.seen[s.id]=true; save(); openStation(s.id); };
}

function itemHTML(q,s){
  var r=it(q.id), h='<p class="q">'+esc(q.q)+'</p>';
  if(q.fig==='curve') h+='<div class="fig">'+CURVE_SVG+'</div>';
  if(q.fig==='table') h+=(q.table||TABLE_HTML);
  if(q.data) h+='<div class="data">'+esc(q.data)+'</div>';
  if(q.type==='cloze'){
    var parts=q.text.split('___');
    h+='<p class="cloze">'+esc(parts[0])+'<input id="ans" autocomplete="off" autocapitalize="off" aria-label="Lücke">'+esc(parts[1]||'')+'</p>';
  } else if(q.type==='mc'){
    h+='<div class="opts">'+q.options.map(function(o,i){ return '<button class="opt" data-i="'+i+'">'+esc(o)+'</button>'; }).join('')+'</div>';
  } else if(q.type==='num'){
    h+='<div class="numrow"><input id="ans" inputmode="decimal" autocomplete="off" placeholder="Zahl" aria-label="Antwort in '+esc(q.unit)+'"><span class="unit">'+esc(q.unit)+'</span></div>';
  } else if(q.type==='assign'){
    h+=q.rows.map(function(row,i){
      return '<div class="arow" id="row'+i+'"><span>'+esc(row[0])+'</span><select aria-label="Zuordnung für: '+esc(row[0])+'" data-r="'+i+'"><option value="">bitte wählen …</option>'+
        q.choices.map(function(c,j){ return '<option value="'+j+'">'+esc(c)+'</option>'; }).join('')+'</select></div>';
    }).join('');
  }
  h+='<div id="fb">'+(r.v?'<div class="fb hint">Neue Frage – du schaffst das!</div>':'')+'</div>';
  h+='<div class="actions">'+(q.type!=='mc'?'<button class="btn primary" id="chk">Prüfen</button>':'')+
    '<button class="btn" id="hint">Tipp von Dr. Weber</button>'+
    (s.info?'<button class="btn" id="reread">Klimawissen nochmal lesen</button>':'')+'</div>';
  return h;
}

function wireItem(s,q){
  var r=it(q.id);
  $('#hint',modalRoot).onclick=function(){ r.hint=true; save(); $('#fb',modalRoot).innerHTML='<div class="fb hint"><b>Tipp:</b> '+esc(q.hint)+'</div>'; this.disabled=true; };
  if($('#reread',modalRoot)) $('#reread',modalRoot).onclick=function(){ showInfo(s,false); };
  var ok=function(){ r.st='ok'; save(); showSolved(s,q); };
  var fail=function(){ r.tries++; save(); showWrong(s,q); };
  if(q.type==='mc'){
    modalRoot.querySelectorAll('.opt').forEach(function(b){ b.onclick=function(){ var i=+b.getAttribute('data-i'); if(i===q.answer) ok(); else { b.classList.add('wrong'); fail(); } }; });
  } else if(q.type==='num' || q.type==='cloze'){
    var inp=$('#ans',modalRoot); inp.focus();
    var go=function(){
      if(q.type==='cloze'){ if(!inp.value.trim()){ $('#fb',modalRoot).innerHTML='<div class="fb no">Bitte fülle die Lücke aus.</div>'; return; } if(clozeOk(inp.value,q.accept)) ok(); else fail(); return; }
      var v=parseNum(inp.value);
      if(isNaN(v)){ $('#fb',modalRoot).innerHTML='<div class="fb no">Bitte gib eine Zahl ein.</div>'; return; }
      if(Math.abs(v-q.answer)<=q.tol) ok(); else fail();
    };
    $('#chk',modalRoot).onclick=go;
    inp.addEventListener('keydown',function(e){ if(e.key==='Enter') go(); });
  } else if(q.type==='assign'){
    $('#chk',modalRoot).onclick=function(){
      var sels=modalRoot.querySelectorAll('select'), wrong=0, empty=0;
      sels.forEach(function(sel){ if(sel.value==='') empty++; });
      if(empty){ $('#fb',modalRoot).innerHTML='<div class="fb no">Ordne bitte erst alle Aussagen zu.</div>'; return; }
      sels.forEach(function(sel){ var i=+sel.getAttribute('data-r'), row=$('#row'+i,modalRoot);
        if(+sel.value===q.rows[i][1]) row.classList.add('right'); else { row.classList.add('wrong'); wrong++; } });
      if(wrong===0) ok(); else fail();
    };
  }
}

function showWrong(s,q){
  modalRoot.querySelectorAll('.opt,select,#ans').forEach(function(e){ e.disabled=true; });
  $('#fb',modalRoot).innerHTML='<div class="fb no"><b>Leider nicht richtig.</b> Richtig wäre: '+esc(solutionText(q))+'</div><div class="fb hint"><b>Erklärung:</b> '+esc(q.explain)+'</div>';
  $('.actions',modalRoot).innerHTML='<button class="btn primary" id="again">Neue Frage</button>';
  $('#again',modalRoot).onclick=function(){ var r=it(q.id); r.v=(r.v||0)+1; save(); openStation(s.id); };
  $('#again',modalRoot).focus();
}
function showSolved(s,q){
  var last=s.items[s.items.length-1].id===q.id;
  $('#fb',modalRoot).innerHTML='<div class="fb yes"><b>Richtig!</b> '+esc(q.explain)+'</div>';
  modalRoot.querySelectorAll('.opt,select,#ans').forEach(function(e){ e.disabled=true; });
  if(q.type==='mc'){ var b=modalRoot.querySelector('.opt[data-i="'+q.answer+'"]'); if(b) b.classList.add('right'); }
  $('.actions',modalRoot).innerHTML='<button class="btn primary" id="next">'+(last?'Fundstück ansehen':'Nächste Frage')+'</button>';
  $('#next',modalRoot).onclick=function(){ openStation(s.id); };
  $('#next',modalRoot).focus();
  checkProgress();
}
function solutionText(q){
  if(q.type==='cloze') return q.accept[0];
  if(q.type==='mc') return q.options[q.answer];
  if(q.type==='num'){ var d=(q.answer%1===0)?0:(Math.abs(q.answer*10-Math.round(q.answer*10))<1e-9?1:2); return fmt(q.answer,d)+' '+q.unit; }
  return q.rows.map(function(r){ return r[0]+' → '+q.choices[r[1]]; }).join(' · ');
}

function showReward(s, head){
  if(s.grant) S.keys[s.grant]=true; save();
  var r=s.reward, big;
  if(r.kind==='sym') big='<div class="big">'+esc(r.sym)+' '+esc(r.val)+'</div><p>Ein Zettel mit einem Symbol und einer Ziffer.</p>';
  else if(r.kind==='letter') big='<div class="big">'+esc(r.val)+'</div><p>Ein Zettel mit einem Buchstaben.</p>';
  else if(r.kind==='item') big='<div class="big item">'+esc(r.val)+'</div><p>Das kommt ins Boot.</p>';
  else big='<p>Bonusaufgabe erledigt!</p>';
  var h=head+'<div class="reward">'+big+(s.grantText?'<div class="fb hint">'+esc(s.grantText)+'</div>':'')+
    (s.log?'<div class="logcard"><span class="kicker">Neuer Logbuch-Eintrag</span>'+logCardHTML(s)+'</div>':'')+
    '<div class="actions" style="justify-content:center"><button class="btn primary" id="back">Zurück in den Raum</button></div></div>';
  openModal(h);
  $('#back',modalRoot).onclick=closeModal;
}
function logCardHTML(s){ return '<h3>'+esc(s.log.t)+'</h3>'+s.log.body+(s.info?'<p class="clim"><b>Klimawissen:</b> '+esc(s.info)+'</p>':''); }

function checkProgress(){
  var n=function(r){ return stationsOf(r).filter(stationDone).length; };
  if(S.room===1){ if(n(1)===5) funk('r1all'); else if(n(1)>=2) funk('r1half'); }
  if(S.room===2 && n(2)===5) funk('r2all');
  if(S.room===3 && n(3)===4) funk('r3all');
  save();
}

/* ================= TÜREN ================= */
function openDoor(){
  var room=S.room, D=DOORS[room], st=stationsOf(room), got=st.filter(stationDone).length;
  if(room===3 && S.doors[3] && !S.escaped){ openPlan(); return; }
  if(got<st.length){
    var what = room===3 ? 'Im Boot fehlt noch etwas: Du hast erst <b>'+got+' von '+st.length+'</b> Dingen.' : 'Du hast erst <b>'+got+' von '+st.length+'</b> Fundstücken. Sieh dich weiter um!';
    openModal('<span class="kicker">Verschlossen</span><h2>'+D.title+'</h2><p>'+what+'</p><div class="actions"><button class="btn primary" id="ok">Weitersuchen</button></div>');
    $('#ok',modalRoot).onclick=closeModal; return;
  }
  var boxes=''; for(var i=0;i<D.len;i++) boxes+='<input maxlength="1" '+(D.numeric?'inputmode="numeric"':'autocapitalize="characters"')+' aria-label="Stelle '+(i+1)+'" data-c="'+i+'">';
  openModal('<span class="kicker">Schloss</span><h2>'+D.title+'</h2><p>'+esc(D.text)+'</p>'+invHTML(room)+'<div class="codeinput">'+boxes+'</div><div id="fb"></div><div class="actions"><button class="btn rust" id="try">Öffnen</button><button class="btn" id="nb">Notizbuch</button></div>');
  var ins=modalRoot.querySelectorAll('.codeinput input');
  ins.forEach(function(inp,i){ inp.addEventListener('input',function(){ if(inp.value && ins[i+1]) ins[i+1].focus(); }); });
  ins[0].focus();
  $('#nb',modalRoot).onclick=openNotes;
  $('#try',modalRoot).onclick=function(){
    var code=''; ins.forEach(function(x){ code+=x.value.trim().toUpperCase(); });
    if(code===D.code){
      S.doors[room]=true;
      if(room===1){ S.room=2; funk('r2'); save(); openModal('<span class="kicker">Geschafft</span><h2>Die Tür springt auf!</h2><p>Du stolperst die Wendeltreppe hinunter ins Messlabor. Hier steht schon Wasser auf dem Boden …</p><div class="actions"><button class="btn primary" id="ok">Weiter</button></div>'); $('#ok',modalRoot).onclick=closeModal; }
      else if(room===2){ S.room=3; funk('r3'); save(); openModal('<span class="kicker">Geschafft</span><h2>Raus aus dem Labor!</h2><p>Der Weg zum Deich ist überflutet. Du watest über den Hof in den Bootsschuppen. Hier liegt ein Rettungsboot – aber es ist noch nicht startklar.</p><div class="actions"><button class="btn primary" id="ok">Weiter</button></div>'); $('#ok',modalRoot).onclick=closeModal; }
      else { save(); openPlan(); }
    } else $('#fb',modalRoot).innerHTML='<div class="fb no">Das Schloss bleibt zu. Prüfe deine Hinweise im Notizbuch.</div>';
  };
}

/* ================= KRISENRAT ================= */
function openPlan(){
  var rows=PLAN.map(function(r,i){ return '<div class="arow" id="row'+i+'"><span>'+esc(r[0])+'</span><select data-r="'+i+'" aria-label="Wer ist zuständig: '+esc(r[0])+'"><option value="">bitte wählen …</option>'+PLAN_CHOICES.map(function(c,j){return '<option value="'+j+'">'+c+'</option>';}).join('')+'</select></div>'; }).join('');
  openModal('<span class="kicker">Letzte Station · Am Boot</span><h2>Der Krisenrat</h2>'+
   '<div class="story">Das Tor ist offen, das Boot wartet. Dr. Weber: „Bevor du ablegst: Der Krisenrat der Stadt will wissen, wie wir weitere Katastrophen verhindern können. Wer kann was tun? Hier gibt es kein Richtig oder Falsch – manches passt auf mehrere Ebenen.“</div>'+
   '<p class="q">Wer kann die jeweilige Maßnahme umsetzen?</p>'+rows+
   '<label class="field" for="folge">Welche Folge des Klimawandels betrifft dich oder deine Familie am meisten?</label>'+
   '<select id="folge" class="wide"><option value="">bitte wählen …</option>'+FOLGEN.map(function(f,i){ return '<option value="'+i+'">'+esc(f)+'</option>'; }).join('')+'</select>'+
   '<label class="field" for="folgeNote">Warum? Woran merkst du das? (ein Satz)</label><input class="text" id="folgeNote" autocomplete="off">'+
   '<label class="field" for="note">Welche Maßnahme hältst du für am wirksamsten? Begründe kurz mit Physik – du bringst das in die Diskussion mit.</label><textarea id="note"></textarea>'+
   '<div id="fb"></div><div class="actions"><button class="btn rust" id="send">Plan abgeben und ablegen</button></div>', function(){ render(); });
  $('#send',modalRoot).onclick=function(){
    var sels=modalRoot.querySelectorAll('select[data-r]'), plan=[], empty=0;
    sels.forEach(function(s){ if(s.value==='') empty++; plan.push(s.value===''?null:+s.value); });
    if(empty){ $('#fb',modalRoot).innerHTML='<div class="fb no">Ordne bitte alle Maßnahmen zu.</div>'; return; }
    if($('#folge',modalRoot).value===''){ $('#fb',modalRoot).innerHTML='<div class="fb no">Wähle bitte aus, welche Folge dich oder deine Familie am meisten betrifft.</div>'; return; }
    S.folge=+$('#folge',modalRoot).value; S.folgeNote=$('#folgeNote',modalRoot).value.trim();
    S.plan=plan; S.planNote=$('#note',modalRoot).value.trim();
    S.escaped=true; S.escTime=Date.now(); S.view='escape'; save();
    modalRoot.innerHTML=''; render();
  };
}

/* ================= ENDE / AUSWERTUNG ================= */
function renderEscape(){
  var min=Math.floor(elapsedMs()/60000), sec=Math.floor(elapsedMs()/1000)%60;
  var inTime=elapsedMs()<=TOTAL_MIN*60000, bonusDone=stationsOf(4).every(stationDone);
  app.innerHTML='<div class="screen"><div class="sheet">'+
   '<span class="kicker">'+(inTime?'Entkommen!':'Gerettet!')+'</span>'+
   '<h1>'+(inTime?'Du hast es geschafft!':'Das Boot hat dich geholt!')+'</h1>'+
   '<p>'+(inTime?'Das Boot gleitet durch das Tor, hinter dir schwappt die Elbe gegen die Wetterwarte. Deine Zeit: <b>'+min+' Min. '+sec+' s</b>.':'Das Wasser stand schon hoch, aber die Feuerwehr hat dich mit dem Boot abgeholt.')+'</p>'+
   '<div class="radio-msg"><div class="avatar" aria-hidden="true">W</div><div><div class="who">Dr. Weber · per Funk</div>'+
   (S.folge!=null?'„Am meisten betrifft dich: <b>'+esc(FOLGEN[S.folge].split(' (')[0])+'</b>. Genau deshalb lohnt es sich, etwas zu tun: Jedes Zehntelgrad weniger Erwärmung macht solche Ereignisse seltener.“<br><br>':'')+
   (S.planNote?'„Danke für deinen Plan! Deinen Vorschlag – <i>'+esc(S.planNote)+'</i> – bringe ich in den Krisenrat ein. Besprecht ihn gleich in der Klasse.“':'„Danke für deinen Plan! Überlege dir für die Diskussion, welche Maßnahme du am wirksamsten findest.“')+
   '</div></div><div class="actions"><button class="btn rust" id="ev">Meine Auswertung &amp; Logbuch</button>'+
   (!bonusDone?'<button class="btn water" id="bo">Bonusraum: Pegelhäuschen</button>':'')+'</div>'+
   (!bonusDone?'<p style="font-size:15px;color:var(--muted)">Bist du früh fertig? Im Bonusraum warten drei schwierigere Aufgaben.</p>':'')+
  '</div></div>';
  $('#ev').onclick=function(){ S.view='eval'; save(); render(); };
  if($('#bo')) $('#bo').onclick=function(){ S.room=4; S.view='game'; funk('bonus'); save(); render(); };
}

function catResults(){
  return CATS.map(function(c){
    var pts=0,max=0,open=0;
    STATIONS.forEach(function(s){ s.items.forEach(function(q){ if(q.cat!==c.id) return; var st=it(q.id).st; if(st!=='ok'){ if(s.room!==4) open++; return; } pts+=itemPoints(q); max+=2; }); });
    var p=max?pts/max:null, cls, label;
    if(p===null){ cls='none'; label='nicht bearbeitet'; } else if(p>=0.8){ cls='good'; label='sitzt sicher'; } else if(p>=0.5){ cls='mid'; label='fast sicher'; } else { cls='bad'; label='hier noch üben'; }
    return {c:c,p:p,cls:cls,label:label,open:open};
  });
}
function renderEval(){
  var order={bad:0,none:1,mid:2,good:3};
  var sorted=catResults().sort(function(a,b){ return order[a.cls]-order[b.cls]; });
  var h='<div class="evalwrap"><span class="kicker">Deine Auswertung'+(S.name?' · '+esc(S.name):'')+'</span><h1 style="font-size:38px">Wo stehst du vor der Leistungskontrolle?</h1>'+
   '<p>Für jede Frage zählt: auf Anhieb und ohne Tipp gelöst = 2 Punkte, mit Tipp oder erst bei der zweiten Frage gelöst = 1 Punkt, später gelöst = 0 Punkte.</p>'+
   '<div class="legend"><span><b style="color:var(--ok)">sitzt sicher</b> ab 80 %</span><span><b style="color:var(--mid)">fast sicher</b> ab 50 %</span><span><b style="color:var(--bad)">hier noch üben</b> unter 50 %</span></div><div class="cats">';
  sorted.forEach(function(r){ var pct=r.p===null?0:Math.round(r.p*100);
    h+='<div class="cat '+r.cls+'"><span class="st">'+r.label+(r.p!==null?' · '+pct+' %':'')+'</span><h3>'+esc(r.c.name)+'</h3><div class="bar"><i style="width:'+pct+'%"></i></div>'+
      (r.cls!=='good'?'<p class="tipp"><b>So übst du:</b> '+esc(r.c.practice)+'</p>':'<p class="tipp">Das kannst du schon gut. Ein kurzer Blick ins Logbuch reicht.</p>')+
      (r.open?'<p class="tipp" style="color:var(--muted)">'+r.open+' Frage(n) nicht bearbeitet.</p>':'')+'</div>'; });
  h+='</div><div class="panel"><h2 style="font-size:26px;margin-bottom:6px">Dein Logbuch</h2><p style="margin-top:0">Deine Zusammenfassung zum Lernbereich Wärmelehre und zum Klimawandel.</p>';
  STATIONS.forEach(function(s){ if(!s.log) return; h+=stationDone(s)?'<div class="logcard">'+logCardHTML(s)+'</div>':'<div class="logcard" style="opacity:.6"><h3>'+esc(s.log.t)+'</h3><p>Nicht freigeschaltet – diese Station hast du nicht bearbeitet.</p></div>'; });
  h+='</div><div class="actions"><button class="btn rust" id="pr">Auswertung &amp; Logbuch drucken / als PDF sichern</button>'+
    (S.escaped && !stationsOf(4).every(stationDone)?'<button class="btn water" id="bo">Bonusraum</button>':'')+
    (!S.escaped?'<button class="btn" id="bk">Zurück zum Spiel</button>':'')+'</div></div>';
  app.innerHTML=h;
  $('#pr').onclick=doPrint;
  if($('#bo')) $('#bo').onclick=function(){ S.room=4; S.view='game'; funk('bonus'); save(); render(); };
  if($('#bk')) $('#bk').onclick=function(){ S.view='game'; save(); render(); };
  window.scrollTo(0,0);
}
function doPrint(){
  var h='<h1>Escape Room Klimawandel – meine Auswertung</h1><p>'+(S.name?'Name: <b>'+esc(S.name)+'</b> · ':'')+'Datum: '+new Date().toLocaleDateString('de-DE')+'</p><h2>Wo stehe ich?</h2>';
  catResults().forEach(function(r){ h+='<div class="pc"><b>'+esc(r.c.name)+'</b> – '+r.label+(r.p!==null?' ('+Math.round(r.p*100)+' %)':'')+(r.cls!=='good'?'<p>So übst du: '+esc(r.c.practice)+'</p>':'')+'</div>'; });
  if(S.folge!=null) h+='<h2>Diese Folge betrifft mich am meisten</h2><div class="pc">'+esc(FOLGEN[S.folge])+(S.folgeNote?'<br>'+esc(S.folgeNote):'')+'</div>';
  if(S.planNote) h+='<h2>Mein Vorschlag für den Krisenrat</h2><div class="pc">'+esc(S.planNote)+'</div>';
  h+='<h2>Mein Logbuch</h2>';
  STATIONS.forEach(function(s){ if(s.log && stationDone(s)) h+='<div class="pc">'+logCardHTML(s)+'</div>'; });
  document.getElementById('print').innerHTML=h; window.print();
}

function openLog(){
  var h='<span class="kicker">Deine Zusammenfassung</span><h2>Logbuch</h2>', any=false;
  STATIONS.forEach(function(s){ if(!s.log) return; if(stationDone(s)){ any=true; h+='<div class="logcard">'+logCardHTML(s)+'</div>'; } });
  if(!any) h+='<p>Löse die erste Aufgabe, dann erscheint hier dein erster Eintrag.</p>';
  openModal(h);
}
function openMenu(){
  openModal('<span class="kicker">Menü · Version '+VERSION+'</span><h2>Einstellungen</h2><p>Dein Spielstand wird auf diesem iPad gespeichert. Du kannst die Seite schließen und später weiterspielen.</p>'+
   '<div class="actions"><button class="btn" id="m-eval">Zwischenstand ansehen</button><button class="btn" id="m-reset">Neu starten</button></div>');
  $('#m-eval',modalRoot).onclick=function(){ modalRoot.innerHTML=''; S.view='eval'; save(); render(); };
  $('#m-reset',modalRoot).onclick=function(){
    $('.actions',modalRoot).innerHTML='<p style="margin:0 0 10px;font-weight:600">Wirklich neu starten? Dein ganzer Fortschritt wird gelöscht.</p><button class="btn rust" id="m-yes">Ja, neu starten</button><button class="btn" id="m-no">Abbrechen</button>';
    $('#m-yes',modalRoot).onclick=function(){ S=fresh(); save(); modalRoot.innerHTML=''; render(); };
    $('#m-no',modalRoot).onclick=closeModal;
  };
}

/* ================= TIMER ================= */
function startTick(){
  if(tick) clearInterval(tick);
  tick=setInterval(function(){
    if(!S.started || S.escaped || S.view!=='game' || S.room===4) return;
    var p=$('.pegel'); if(p){ var tmp=document.createElement('div'); tmp.innerHTML=pegelHTML(); p.replaceWith(tmp.firstChild); }
    if(S.room===2 && !modalRoot.innerHTML){ var sc=$('#scene svg'); if(sc){ var t=document.createElement('div'); t.innerHTML=scene2(); sc.replaceWith(t.firstChild); } }
    if(minutesLeft()===0 && !S.timeUpSeen && !modalRoot.innerHTML){
      S.timeUpSeen=true; save();
      openModal('<span class="kicker">Pegel 9,40 m</span><h2>Das Wasser ist da!</h2><p>Die Zeit ist abgelaufen – aber keine Sorge: Die Feuerwehr ist mit dem Boot unterwegs. Du darfst ohne Zeitdruck weiterspielen. Für deine Auswertung zählt jede Frage, die du bearbeitest.</p><div class="actions"><button class="btn primary" id="ok">Weiterspielen</button><button class="btn" id="ev">Zur Auswertung</button></div>');
      $('#ok',modalRoot).onclick=closeModal;
      $('#ev',modalRoot).onclick=function(){ modalRoot.innerHTML=''; S.view='eval'; save(); render(); };
    }
  },5000);
}

/* ================= UPDATE-PRÜFUNG ================= */
function checkUpdate(){
  if(!window.fetch || location.protocol==='file:') return;
  try{
    fetch(location.pathname+'?check='+Date.now(),{cache:'no-store'}).then(function(r){ return r.ok?r.text():''; }).then(function(t){
      var m=t && t.match(/game\.js\?v=([0-9.]+)/);
      if(m && m[1]!==VERSION && !document.getElementById('upd')){
        var d=document.createElement('div'); d.id='upd'; d.className='upd';
        d.innerHTML='Es gibt eine neue Version des Spiels. <button class="btn small rust">Jetzt neu laden</button>';
        d.querySelector('button').onclick=function(){ location.replace(location.pathname+'?v='+m[1]); };
        document.body.appendChild(d);
      }
    }).catch(function(){});
  }catch(e){}
}

render();
if(S.started) startTick();
checkUpdate();
document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible') checkUpdate(); });
})();
