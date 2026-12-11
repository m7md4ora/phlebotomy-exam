/* رسومات SVG مرسومة بالكود — من غير أي صور من النت */

var FIG = (function () {

  function tube(x, cap, label, opt) {
    opt = opt || {};
    var liquid = opt.liquid || '#b3202a';
    var num = opt.num
      ? '<circle cx="' + (x + 21) + '" cy="14" r="13" fill="#0f7b7b"/>' +
        '<text x="' + (x + 21) + '" y="19" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">' + opt.num + '</text>'
      : '';
    return '<g>' + num +
      '<rect x="' + (x - 4) + '" y="26" width="50" height="26" rx="9" fill="' + cap + '"/>' +
      '<rect x="' + (x - 4) + '" y="26" width="50" height="10" rx="5" fill="#ffffff" opacity=".3"/>' +
      '<rect x="' + x + '" y="44" width="42" height="116" rx="14" fill="#ffffff" stroke="#c9d7e1" stroke-width="2"/>' +
      '<rect x="' + (x + 5) + '" y="86" width="32" height="69" rx="11" fill="' + liquid + '"/>' +
      '<rect x="' + (x + 9) + '" y="52" width="5" height="26" rx="2.5" fill="#ffffff" opacity=".8"/>' +
      '<text x="' + (x + 21) + '" y="184" text-anchor="middle" font-size="13" font-weight="600" fill="#12344d">' + label + '</text>' +
      '</g>';
  }

  var CAP = {
    blue: '#8ec5e8',
    gold: '#d8a53c',
    green: '#2f9e6a',
    lav: '#9b8ad4',
    gray: '#9aa7b3',
    yellow: '#f0cf45',
    red: '#d04a3f'
  };

  return {

    /* تيوبات بألوانها */
    tubes: '<svg viewBox="0 0 420 196" role="img" aria-label="تيوبات بألوانها">' +
      tube(22, CAP.blue, 'أزرق فاتح') +
      tube(106, CAP.gold, 'سيرم') +
      tube(190, CAP.green, 'هبارين') +
      tube(274, CAP.lav, 'EDTA') +
      tube(358, CAP.gray, 'فلورايد') +
      '</svg>',

    /* ترتيب السحب */
    order: '<svg viewBox="0 0 560 210" role="img" aria-label="ترتيب السحب">' +
      tube(486, CAP.yellow, 'مزرعة الدم', { num: 1 }) +
      tube(402, CAP.blue, 'سيترات', { num: 2 }) +
      tube(318, CAP.gold, 'سيرم', { num: 3 }) +
      tube(234, CAP.green, 'هبارين', { num: 4 }) +
      tube(150, CAP.lav, 'EDTA', { num: 5 }) +
      tube(66, CAP.gray, 'فلورايد', { num: 6 }) +
      '</svg>',

    /* الوريد في الذراع */
    arm: '<svg viewBox="0 0 360 210" role="img" aria-label="أوردة الذراع">' +
      armBase() +
      '</svg>',

    /* الوريد في الذراع — بأرقام ومفتاح */
    armLabeled: '<svg viewBox="0 0 360 240" role="img" aria-label="أوردة الذراع بالأسماء">' +
      armBase() +
      dot(150, 78, '1') + dot(248, 120, '2') + dot(150, 138, '3') +
      '<text x="180" y="204" text-anchor="middle" font-size="13" font-weight="700" fill="#12344d">' +
      '1 الرأسي · 2 المرفقي الأوسط · 3 القاعدي</text>' +
      '<text x="180" y="224" text-anchor="middle" font-size="12" fill="#5b7183">' +
      'Cephalic · Median cubital · Basilic</text>' +
      '</svg>',

    /* أدوات السحب */
    equip: '<svg viewBox="0 0 420 190" role="img" aria-label="أدوات السحب">' +
      '<g transform="translate(76,66)">' +
        '<line x1="0" y1="-24" x2="0" y2="0" stroke="#7c8894" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="-7" y="0" width="14" height="16" rx="5" fill="#c9dbe4" stroke="#9db6c4" stroke-width="1.5"/>' +
        '<path d="M-6 9 L-27 25 L-27 41 L-6 25 Z" fill="#8fd0e8" stroke="#79bcd4" stroke-width="1.5"/>' +
        '<path d="M6 9 L27 25 L27 41 L6 25 Z" fill="#8fd0e8" stroke="#79bcd4" stroke-width="1.5"/>' +
        '<path d="M0 16 C0 46 0 54 0 62" stroke="#c3d3dc" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '</g>' +
      '<text x="76" y="172" text-anchor="middle" font-size="13" font-weight="600" fill="#12344d">بترفلاي</text>' +
      '<g transform="translate(210,66)">' +
        '<line x1="0" y1="-24" x2="0" y2="-4" stroke="#7c8894" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="-13" y="-4" width="26" height="14" rx="4" fill="#c9dbe4" stroke="#9db6c4" stroke-width="1.5"/>' +
        '<rect x="-14" y="10" width="28" height="58" rx="7" fill="#eef4f8" stroke="#b9c9d4" stroke-width="1.8"/>' +
        '<rect x="-9" y="22" width="18" height="40" rx="5" fill="#f6dfe0" stroke="#d9b6b7" stroke-width="1.2"/>' +
        '<rect x="-9" y="40" width="18" height="22" rx="5" fill="#c45a5f"/>' +
      '</g>' +
      '<text x="210" y="172" text-anchor="middle" font-size="13" font-weight="600" fill="#12344d">هولدر وإبرة</text>' +
      '<g transform="translate(340,66)">' +
        '<line x1="0" y1="-24" x2="0" y2="-10" stroke="#7c8894" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="-15" y="-10" width="30" height="8" rx="3" fill="#c9dbe4"/>' +
        '<rect x="-12" y="-2" width="24" height="56" rx="4" fill="#eef4f8" stroke="#b9c9d4" stroke-width="1.8"/>' +
        '<rect x="-9" y="14" width="18" height="40" rx="3" fill="#f6dfe0" stroke="#d9b6b7" stroke-width="1.2"/>' +
        '<rect x="-9" y="28" width="18" height="26" rx="3" fill="#c45a5f"/>' +
        '<rect x="-4" y="54" width="8" height="20" rx="3" fill="#c3d3dc"/>' +
        '<rect x="-16" y="70" width="32" height="7" rx="3" fill="#c3d3dc"/>' +
      '</g>' +
      '<text x="340" y="172" text-anchor="middle" font-size="13" font-weight="600" fill="#12344d">سرنجة</text>' +
      '</svg>',

    /* تحلل الدم */
    hemo: '<svg viewBox="0 0 320 200" role="img" aria-label="سيرم طبيعي مقابل سيرم متحلل">' +
      hemoTube(64, '#f0e2a8', 'سيرم طبيعي') +
      hemoTube(206, '#cf6f6f', 'سيرم متحلل') +
      '</svg>'
  };

  function vein(d) {
    return '<path d="' + d + '" fill="none" stroke="#8aa8cb" stroke-width="7" stroke-linecap="round" opacity=".3"/>' +
      '<path d="' + d + '" fill="none" stroke="#41679b" stroke-width="3.4" stroke-linecap="round"/>';
  }

  function armBase() {
    var ceph = 'M286 60 C244 70 190 78 140 80 C126 81 112 83 102 85';
    var basil = 'M288 160 C244 152 190 144 140 139 C126 138 112 136 102 135';
    var median = 'M264 154 C256 128 246 100 236 72';
    return '' +
      '<path d="M60 72 C170 56 250 46 296 52 C311 70 317 96 317 110 C317 126 311 150 296 168 C250 174 170 164 60 146 Z" fill="#f6d9c6" stroke="#e0bda6" stroke-width="2"/>' +
      '<rect x="44" y="68" width="50" height="84" rx="17" fill="#f6d9c6" stroke="#e0bda6" stroke-width="2"/>' +
      '<rect x="12" y="74" width="36" height="15" rx="7.5" fill="#f6d9c6" stroke="#e0bda6" stroke-width="1.6"/>' +
      '<rect x="8" y="93" width="40" height="15" rx="7.5" fill="#f6d9c6" stroke="#e0bda6" stroke-width="1.6"/>' +
      '<rect x="10" y="112" width="38" height="15" rx="7.5" fill="#f6d9c6" stroke="#e0bda6" stroke-width="1.6"/>' +
      '<rect x="16" y="131" width="32" height="14" rx="7" fill="#f6d9c6" stroke="#e0bda6" stroke-width="1.6"/>' +
      '<path d="M46 146 C40 160 46 172 58 172 C66 172 70 166 70 158" fill="#f6d9c6" stroke="#e0bda6" stroke-width="1.8"/>' +
      '<ellipse cx="200" cy="70" rx="80" ry="12" fill="#ffffff" opacity=".2"/>' +
      '<path d="M292 58 C285 100 285 128 292 166" stroke="#e6c6b1" stroke-width="2" fill="none" opacity=".85"/>' +
      vein(ceph) + vein(basil) + vein(median);
  }

  function dot(x, y, n) {
    return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="#ffffff" stroke="#12344d" stroke-width="1.6"/>' +
      '<text x="' + x + '" y="' + (y + 4.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#12344d">' + n + '</text>';
  }

  function hemoTube(x, serum, label) {
    return '<g>' +
      '<rect x="' + (x - 4) + '" y="26" width="50" height="26" rx="9" fill="#b9c9d4"/>' +
      '<rect x="' + (x - 4) + '" y="26" width="50" height="10" rx="5" fill="#ffffff" opacity=".3"/>' +
      '<rect x="' + x + '" y="44" width="42" height="116" rx="14" fill="#ffffff" stroke="#c9d7e1" stroke-width="2"/>' +
      '<rect x="' + (x + 5) + '" y="86" width="32" height="22" fill="' + serum + '"/>' +
      '<rect x="' + (x + 5) + '" y="106" width="32" height="49" rx="0" fill="#8e1b22"/>' +
      '<rect x="' + (x + 5) + '" y="140" width="32" height="15" rx="11" fill="#8e1b22"/>' +
      '<rect x="' + (x + 5) + '" y="86" width="32" height="4" fill="#ffffff" opacity=".35"/>' +
      '<text x="' + (x + 21) + '" y="186" text-anchor="middle" font-size="13" font-weight="600" fill="#12344d">' + label + '</text>' +
      '</g>';
  }

})();
