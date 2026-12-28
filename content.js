(function () {
  'use strict';
  const HOST_TAG = 'OP-STAP-SELECTOR';
  const state = { on: false, collapsed: new Set() };

  const boot = setInterval(() => {
    const host = document.querySelector(HOST_TAG);
    if (host && host.shadowRoot && host.shadowRoot.querySelector('.op-stap-selector__toolbar')) {
      clearInterval(boot);
      init(host.shadowRoot);
    }
  }, 300);

  const ICONS = {
    filter:  '<svg class="op-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>',
    sliders: '<svg class="op-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
    print:   '<svg class="op-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>'
  };

  // Official Op.stap palette (from live DevTools recon).
  const PALETTE = {
    teal:    '#5AC3CC',
    magenta: '#B72A8D',
    ink:     '#34495E',
    muted:   '#444444',
    line:    '#e3e7ea',
    tint:    '#E9F7F8',
    panel:   '#F0F2F5'
  };

  const esc = s => (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');

  // Official Op.stap logo (inline SVG, self-contained).
  const LOGO_SVG = `<svg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='227.063' height='26' viewBox='0 0 227.063 26'><defs><clipPath id='clip-path'><rect width='227.063' height='26' transform='translate(0 0)' fill='#859198'/></clipPath></defs><g clip-path='url(#clip-path)'><path d='M150.185,23.677A7.342,7.342,0,0,1,147.23,18.5a.71.71,0,0,1,.709-.795h6.047a.707.707,0,0,1,.695.562,2.412,2.412,0,0,0,.706,1.362,2.835,2.835,0,0,0,3.332.125,1.592,1.592,0,0,0,.623-1.336,1.89,1.89,0,0,0-1.033-1.71,18.236,18.236,0,0,0-3.349-1.354,30.145,30.145,0,0,1-3.973-1.586,7.62,7.62,0,0,1-2.637-2.245,6.226,6.226,0,0,1-1.122-3.866,7.045,7.045,0,0,1,1.212-4.151A7.492,7.492,0,0,1,151.789.891,12.5,12.5,0,0,1,156.634,0a11.056,11.056,0,0,1,7,2.049,7.176,7.176,0,0,1,2.729,4.966.709.709,0,0,1-.709.789h-6.18a.718.718,0,0,1-.7-.58,1.976,1.976,0,0,0-.629-1.131,2.5,2.5,0,0,0-1.692-.57,1.811,1.811,0,0,0-1.283.463,1.708,1.708,0,0,0-.5,1.318,1.626,1.626,0,0,0,.552,1.229,5.06,5.06,0,0,0,1.372.891q.819.374,2.423.944a29.892,29.892,0,0,1,3.937,1.621,8.048,8.048,0,0,1,2.673,2.245,5.771,5.771,0,0,1,1.122,3.652,7.4,7.4,0,0,1-1.122,4.026,7.7,7.7,0,0,1-3.242,2.814,11.306,11.306,0,0,1-5.007,1.034,11.777,11.777,0,0,1-7.2-2.084' transform='translate(-98.073 0)' fill='#1a2a36'/><path d='M228.631,2.121V5.785a.947.947,0,0,1-.947.947h-5.751V25.381a.913.913,0,0,1-.913.913h-5.158a.913.913,0,0,1-.913-.913V6.732h-5.68a.947.947,0,0,1-.947-.947V2.121a.947.947,0,0,1,.947-.947h18.415a.947.947,0,0,1,.947.947' transform='translate(-138.773 -0.782)' fill='#1a2a36'/><path d='M125.171,61.43a3.3,3.3,0,1,1-3.3-3.3,3.3,3.3,0,0,1,3.3,3.3' transform='translate(-78.991 -38.725)' fill='#980e6f'/><path d='M279.013,22.2h-8.908l-1.182,3.575a.761.761,0,0,1-.722.522h-5.7a.761.761,0,0,1-.715-1.022l8.45-23.18a1.4,1.4,0,0,1,1.312-.918h6.1a1.4,1.4,0,0,1,1.313.92l8.417,23.179a.761.761,0,0,1-.716,1.021h-5.74a.761.761,0,0,1-.722-.522Zm-1.746-5.345L274.56,8.727l-2.673,8.124Z' transform='translate(-174.355 -0.782)' fill='#1a2a36'/><path d='M362.284,5.448a7.461,7.461,0,0,0-3.189-3.06,11.019,11.019,0,0,0-5.149-1.106h-10.44v9.562c.014,1.9-.02,3.568.007,4.834a18.168,18.168,0,0,0,.313,3.011,11.588,11.588,0,0,0,5.584,7.4.729.729,0,0,0,1.079-.642V18.5h3.456a10.663,10.663,0,0,0,5.184-1.161,7.716,7.716,0,0,0,3.171-3.1,8.864,8.864,0,0,0,1.051-4.3,9.227,9.227,0,0,0-1.069-4.5m-9.015,7.3H350.49V7.107h2.779q2.957,0,2.957,2.839,0,2.8-2.957,2.8' transform='translate(-228.822 -0.853)' fill='#1a2a36'/><path d='M24.43,1.22H12.174v.014c-.319-.027-.641-.044-.967-.044A11.22,11.22,0,0,0,0,12.4v2.85a11.37,11.37,0,0,0,11.4,11.4A11.221,11.221,0,0,0,22.414,15.466h0V10.921a.313.313,0,0,0-.313-.312h-2.15a.351.351,0,0,1-.309-.517ZM16.237,15.446a5.029,5.029,0,1,1-10.059,0V12.4a5.029,5.029,0,0,1,10.059,0Z' transform='translate(0 -0.793)' fill='#3eb1ba'/><path d='M93.9,5.448a7.463,7.463,0,0,0-3.189-3.061,11.023,11.023,0,0,0-5.149-1.106H73.174l4.786,8.87a.351.351,0,0,1-.309.517H75.436a.311.311,0,0,0-.312.31c0,.923-.013,3.654.009,4.7a18.17,18.17,0,0,0,.313,3.011,11.588,11.588,0,0,0,5.584,7.4.729.729,0,0,0,1.079-.642V18.5h3.456a10.663,10.663,0,0,0,5.184-1.161,7.716,7.716,0,0,0,3.171-3.1,8.864,8.864,0,0,0,1.051-4.3,9.227,9.227,0,0,0-1.069-4.5m-9.015,7.3H82.108V7.107h2.779q2.957,0,2.957,2.839,0,2.8-2.957,2.8' transform='translate(-48.744 -0.853)' fill='#3eb1ba'/><rect width='1.653' height='8.736' transform='translate(143.046 2.695)' fill='#859198'/><path d='M443.483,18.2H438.7a1.627,1.627,0,0,0,.5,1.11,1.529,1.529,0,0,0,1.075.4,1.35,1.35,0,0,0,1.31-.791h1.783a2.977,2.977,0,0,1-1.087,1.552,3.171,3.171,0,0,1-1.971.608,3.413,3.413,0,0,1-1.694-.419,2.948,2.948,0,0,1-1.169-1.187,3.639,3.639,0,0,1-.419-1.771,3.7,3.7,0,0,1,.413-1.783,2.884,2.884,0,0,1,1.157-1.181,3.715,3.715,0,0,1,3.382-.012,2.822,2.822,0,0,1,1.145,1.139,3.449,3.449,0,0,1,.407,1.694,3.908,3.908,0,0,1-.047.637m-1.664-1.11a1.311,1.311,0,0,0-.461-1.021,1.63,1.63,0,0,0-1.1-.384,1.5,1.5,0,0,0-1.033.372,1.632,1.632,0,0,0-.513,1.033Z' transform='translate(-291.122 -9.546)' fill='#859198'/><path d='M465.3,18.2h-4.781a1.627,1.627,0,0,0,.5,1.11,1.529,1.529,0,0,0,1.075.4,1.35,1.35,0,0,0,1.31-.791h1.783a2.977,2.977,0,0,1-1.087,1.552,3.171,3.171,0,0,1-1.971.608,3.414,3.414,0,0,1-1.694-.419,2.945,2.945,0,0,1-1.169-1.187,3.636,3.636,0,0,1-.419-1.771,3.705,3.705,0,0,1,.413-1.783,2.884,2.884,0,0,1,1.157-1.181,3.716,3.716,0,0,1,3.382-.012,2.823,2.823,0,0,1,1.145,1.139,3.448,3.448,0,0,1,.407,1.694,3.908,3.908,0,0,1-.047.637m-1.664-1.11a1.311,1.311,0,0,0-.461-1.021,1.63,1.63,0,0,0-1.1-.384,1.5,1.5,0,0,0-1.033.372,1.632,1.632,0,0,0-.513,1.033Z' transform='translate(-305.656 -9.546)' fill='#859198'/><path d='M484.42,14.662a2.314,2.314,0,0,1,1.175-.3V16.1h-.437a1.674,1.674,0,0,0-1.174.366,1.685,1.685,0,0,0-.4,1.275V21h-1.653V14.461h1.653v1.016a2.32,2.32,0,0,1,.832-.815' transform='translate(-321.038 -9.57)' fill='#859198'/><path d='M498.705,14.662a2.314,2.314,0,0,1,1.175-.3V16.1h-.437a1.674,1.674,0,0,0-1.175.366,1.685,1.685,0,0,0-.4,1.275V21H496.22V14.461h1.653v1.016a2.32,2.32,0,0,1,.832-.815' transform='translate(-330.554 -9.57)' fill='#859198'/><path d='M510.886,20.665a3.018,3.018,0,0,1-1.187-1.187,3.557,3.557,0,0,1-.431-1.771,3.474,3.474,0,0,1,.443-1.77,3.071,3.071,0,0,1,1.21-1.187,3.7,3.7,0,0,1,3.423,0,3.078,3.078,0,0,1,1.211,1.187,3.478,3.478,0,0,1,.443,1.77,3.414,3.414,0,0,1-.454,1.771,3.15,3.15,0,0,1-1.228,1.187,3.571,3.571,0,0,1-1.73.419,3.443,3.443,0,0,1-1.7-.419m2.544-1.24a1.591,1.591,0,0,0,.632-.655,2.208,2.208,0,0,0,.236-1.063,1.971,1.971,0,0,0-.49-1.434,1.61,1.61,0,0,0-1.2-.5,1.574,1.574,0,0,0-1.187.5,2,2,0,0,0-.478,1.434,2.028,2.028,0,0,0,.466,1.435,1.535,1.535,0,0,0,1.175.5,1.717,1.717,0,0,0,.844-.218' transform='translate(-339.246 -9.546)' fill='#859198'/><path d='M539.124,14.648v6.541h-1.665v-.826a2.185,2.185,0,0,1-.833.667,2.589,2.589,0,0,1-1.116.242,2.769,2.769,0,0,1-1.357-.325,2.288,2.288,0,0,1-.927-.956,3.158,3.158,0,0,1-.337-1.506V14.648h1.653v3.6a1.7,1.7,0,0,0,.39,1.2,1.38,1.38,0,0,0,1.062.419,1.4,1.4,0,0,0,1.075-.419,1.7,1.7,0,0,0,.39-1.2v-3.6Z' transform='translate(-354.982 -9.758)' fill='#859198'/><path d='M557.331,12.779v3.164a.625.625,0,0,0,.16.478.781.781,0,0,0,.537.148h.768v1.393h-1.039a1.821,1.821,0,0,1-2.09-2.031V12.779h-.779V11.421h.779V9.8h1.665v1.617h1.464v1.358Z' transform='translate(-369.635 -6.531)' fill='#859198'/><path d='M575.347,18.2h-4.781a1.627,1.627,0,0,0,.5,1.11,1.529,1.529,0,0,0,1.075.4,1.35,1.35,0,0,0,1.31-.791h1.783a2.977,2.977,0,0,1-1.087,1.552,3.171,3.171,0,0,1-1.971.608,3.414,3.414,0,0,1-1.694-.419,2.945,2.945,0,0,1-1.169-1.187,3.636,3.636,0,0,1-.419-1.771,3.7,3.7,0,0,1,.413-1.783,2.886,2.886,0,0,1,1.157-1.181,3.716,3.716,0,0,1,3.382-.012,2.823,2.823,0,0,1,1.145,1.139,3.448,3.448,0,0,1,.407,1.694,3.914,3.914,0,0,1-.047.637m-1.664-1.11a1.311,1.311,0,0,0-.461-1.021,1.63,1.63,0,0,0-1.1-.384,1.5,1.5,0,0,0-1.033.372,1.633,1.633,0,0,0-.513,1.033Z' transform='translate(-378.962 -9.546)' fill='#859198'/><path d='M592.336,20.795a2.542,2.542,0,0,1-1.009-.785,1.992,1.992,0,0,1-.408-1.1h1.665a.906.906,0,0,0,.372.626,1.3,1.3,0,0,0,.809.248,1.254,1.254,0,0,0,.738-.189.572.572,0,0,0,.266-.484.511.511,0,0,0-.325-.478,6.08,6.08,0,0,0-1.033-.348,8.828,8.828,0,0,1-1.2-.366,2.082,2.082,0,0,1-.8-.579,1.553,1.553,0,0,1-.336-1.051,1.7,1.7,0,0,1,.313-.992,2.1,2.1,0,0,1,.9-.708,3.368,3.368,0,0,1,1.376-.26,2.81,2.81,0,0,1,1.865.584,2.168,2.168,0,0,1,.767,1.576h-1.582a.855.855,0,0,0-.325-.62,1.2,1.2,0,0,0-.773-.231,1.218,1.218,0,0,0-.691.166.526.526,0,0,0-.242.46.541.541,0,0,0,.33.5,5.116,5.116,0,0,0,1.027.349,8.746,8.746,0,0,1,1.169.366,2.062,2.062,0,0,1,.8.584,1.607,1.607,0,0,1,.349,1.045,1.734,1.734,0,0,1-.313,1.015,2.06,2.06,0,0,1-.9.7,3.4,3.4,0,0,1-1.364.254,3.452,3.452,0,0,1-1.441-.289' transform='translate(-393.637 -9.546)' fill='#859198'/><path d='M432.421,54.368l1.653-5.018h1.759l-2.42,6.541h-2.007L429,49.351h1.771Z' transform='translate(-285.774 -32.875)' fill='#859198'/><path d='M452.645,55.367a3.019,3.019,0,0,1-1.187-1.187,3.557,3.557,0,0,1-.431-1.771,3.475,3.475,0,0,1,.443-1.77,3.071,3.071,0,0,1,1.21-1.187,3.7,3.7,0,0,1,3.423,0,3.077,3.077,0,0,1,1.211,1.187,3.478,3.478,0,0,1,.443,1.77,3.414,3.414,0,0,1-.454,1.771,3.15,3.15,0,0,1-1.228,1.187,3.571,3.571,0,0,1-1.73.419,3.443,3.443,0,0,1-1.7-.419m2.544-1.24a1.591,1.591,0,0,0,.632-.655,2.209,2.209,0,0,0,.236-1.063,1.971,1.971,0,0,0-.49-1.434,1.611,1.611,0,0,0-1.2-.5,1.574,1.574,0,0,0-1.186.5,2,2,0,0,0-.478,1.434,2.029,2.029,0,0,0,.466,1.435,1.535,1.535,0,0,0,1.175.5,1.717,1.717,0,0,0,.844-.218' transform='translate(-300.449 -32.663)' fill='#859198'/><path d='M475.2,55.367a3.018,3.018,0,0,1-1.187-1.187,3.558,3.558,0,0,1-.431-1.771,3.475,3.475,0,0,1,.443-1.77,3.071,3.071,0,0,1,1.21-1.187,3.7,3.7,0,0,1,3.423,0,3.077,3.077,0,0,1,1.211,1.187,3.478,3.478,0,0,1,.443,1.77,3.411,3.411,0,0,1-.454,1.771,3.15,3.15,0,0,1-1.228,1.187,3.571,3.571,0,0,1-1.73.419,3.443,3.443,0,0,1-1.7-.419m2.544-1.24a1.59,1.59,0,0,0,.632-.655,2.209,2.209,0,0,0,.236-1.063,1.971,1.971,0,0,0-.49-1.434,1.611,1.611,0,0,0-1.2-.5,1.574,1.574,0,0,0-1.187.5,2,2,0,0,0-.478,1.434,2.029,2.029,0,0,0,.466,1.435,1.535,1.535,0,0,0,1.175.5,1.717,1.717,0,0,0,.844-.218' transform='translate(-315.477 -32.663)' fill='#859198'/><path d='M499.871,49.364a2.314,2.314,0,0,1,1.175-.3V50.8h-.437a1.378,1.378,0,0,0-1.57,1.641V55.7h-1.653V49.163h1.653v1.016a2.32,2.32,0,0,1,.832-.815' transform='translate(-331.331 -32.687)' fill='#859198'/><path d='M525.844,43.134a.968.968,0,0,1,0-1.381,1.089,1.089,0,0,1,1.452,0,.968.968,0,0,1,0,1.381,1.088,1.088,0,0,1-1.452,0m1.541,7.6h-1.653V44.19h1.653Z' transform='translate(-350.096 -27.628)' fill='#859198'/><path d='M541.1,53.162H536.32a1.627,1.627,0,0,0,.5,1.11,1.529,1.529,0,0,0,1.075.4,1.35,1.35,0,0,0,1.31-.791h1.783a2.977,2.977,0,0,1-1.087,1.552,3.171,3.171,0,0,1-1.971.608,3.414,3.414,0,0,1-1.694-.419,2.945,2.945,0,0,1-1.169-1.187,3.636,3.636,0,0,1-.419-1.771,3.7,3.7,0,0,1,.413-1.783,2.884,2.884,0,0,1,1.157-1.181,3.716,3.716,0,0,1,3.382-.012,2.823,2.823,0,0,1,1.145,1.139,3.448,3.448,0,0,1,.407,1.694,3.907,3.907,0,0,1-.047.637m-1.664-1.11a1.31,1.31,0,0,0-.461-1.021,1.63,1.63,0,0,0-1.1-.384,1.5,1.5,0,0,0-1.033.372,1.633,1.633,0,0,0-.513,1.033Z' transform='translate(-356.15 -32.834)' fill='#859198'/><path d='M556.858,46.713a2.85,2.85,0,0,1,2.6-1.593,2.785,2.785,0,0,1,1.216.277,2.433,2.433,0,0,1,.921.738v-3.1h1.676v8.736H561.6V50.8a2.241,2.241,0,0,1-.862.779,2.7,2.7,0,0,1-1.287.3,2.811,2.811,0,0,1-1.511-.425,2.954,2.954,0,0,1-1.08-1.2,3.847,3.847,0,0,1-.4-1.777,3.782,3.782,0,0,1,.4-1.759m4.516.75a1.666,1.666,0,0,0-.638-.661,1.7,1.7,0,0,0-.862-.23,1.663,1.663,0,0,0-1.482.879,2.057,2.057,0,0,0-.242,1.022,2.123,2.123,0,0,0,.242,1.033,1.738,1.738,0,0,0,.638.678,1.614,1.614,0,0,0,.844.236,1.705,1.705,0,0,0,.862-.23,1.673,1.673,0,0,0,.638-.661,2.381,2.381,0,0,0,0-2.066' transform='translate(-370.684 -28.664)' fill='#859198'/><path d='M586.895,53.162h-4.781a1.628,1.628,0,0,0,.5,1.11,1.53,1.53,0,0,0,1.075.4,1.35,1.35,0,0,0,1.31-.791h1.783a2.978,2.978,0,0,1-1.087,1.552,3.17,3.17,0,0,1-1.971.608,3.413,3.413,0,0,1-1.694-.419,2.948,2.948,0,0,1-1.169-1.187,3.639,3.639,0,0,1-.419-1.771,3.7,3.7,0,0,1,.413-1.783,2.884,2.884,0,0,1,1.157-1.181,3.715,3.715,0,0,1,3.382-.012,2.822,2.822,0,0,1,1.146,1.139,3.448,3.448,0,0,1,.407,1.694,3.908,3.908,0,0,1-.047.637m-1.664-1.11a1.311,1.311,0,0,0-.461-1.021,1.63,1.63,0,0,0-1.1-.384,1.5,1.5,0,0,0-1.033.372,1.633,1.633,0,0,0-.513,1.033Z' transform='translate(-386.655 -32.834)' fill='#859198'/><path d='M606.015,49.62a2.313,2.313,0,0,1,1.175-.3V51.06h-.437a1.378,1.378,0,0,0-1.57,1.641V55.96H603.53V49.419h1.653v1.016a2.318,2.318,0,0,1,.832-.815' transform='translate(-402.038 -32.857)' fill='#859198'/><path d='M623,53.162h-4.781a1.627,1.627,0,0,0,.5,1.11,1.529,1.529,0,0,0,1.075.4,1.35,1.35,0,0,0,1.31-.791h1.783a2.978,2.978,0,0,1-1.087,1.552,3.171,3.171,0,0,1-1.971.608,3.413,3.413,0,0,1-1.694-.419,2.945,2.945,0,0,1-1.169-1.187,3.636,3.636,0,0,1-.419-1.771,3.7,3.7,0,0,1,.413-1.783,2.886,2.886,0,0,1,1.157-1.181,3.716,3.716,0,0,1,3.382-.012,2.826,2.826,0,0,1,1.145,1.139,3.451,3.451,0,0,1,.407,1.694,3.9,3.9,0,0,1-.047.637m-1.664-1.11a1.31,1.31,0,0,0-.461-1.021,1.63,1.63,0,0,0-1.1-.384,1.5,1.5,0,0,0-1.033.372,1.633,1.633,0,0,0-.513,1.033Z' transform='translate(-410.706 -32.834)' fill='#859198'/><path d='M644.819,53.162h-4.781a1.627,1.627,0,0,0,.5,1.11,1.529,1.529,0,0,0,1.075.4,1.35,1.35,0,0,0,1.31-.791H644.7a2.977,2.977,0,0,1-1.087,1.552,3.171,3.171,0,0,1-1.971.608,3.414,3.414,0,0,1-1.694-.419,2.945,2.945,0,0,1-1.169-1.187,3.636,3.636,0,0,1-.419-1.771,3.706,3.706,0,0,1,.413-1.783,2.884,2.884,0,0,1,1.157-1.181,3.716,3.716,0,0,1,3.382-.012,2.822,2.822,0,0,1,1.145,1.139,3.448,3.448,0,0,1,.407,1.694,3.914,3.914,0,0,1-.047.637m-1.664-1.11a1.311,1.311,0,0,0-.461-1.021,1.63,1.63,0,0,0-1.1-.384,1.5,1.5,0,0,0-1.033.372,1.634,1.634,0,0,0-.513,1.033Z' transform='translate(-425.241 -32.834)' fill='#859198'/><path d='M666.965,50.063a2.827,2.827,0,0,1,.72,2.06V55.96h-1.653V52.347a1.7,1.7,0,0,0-.389-1.2,1.38,1.38,0,0,0-1.063-.419,1.414,1.414,0,0,0-1.08.419,1.68,1.68,0,0,0-.4,1.2V55.96h-1.653V49.419H663.1v.815a2.284,2.284,0,0,1,.844-.667,2.616,2.616,0,0,1,1.128-.242,2.519,2.519,0,0,1,1.889.738' transform='translate(-440.623 -32.857)' fill='#859198'/></g></svg>`;

  function init(root) {
    injectStyle(root);
    const obs = new MutationObserver(() => {
      relocate(root);
      addOption(root);
      enhanceCollapse(root);
      if (state.on) injectAll(root);
    });
    obs.observe(root, { childList: true, subtree: true });
    relocate(root);
    enhanceCollapse(root);
  }

  /* --- Move the WHOLE toolbar (as one node) into the logo; search into a bar below --- */
  function relocate(root) {
    const logo    = root.querySelector('.app-logo');
    const aside   = root.querySelector('.op-stap-selector__aside');
    const nav     = root.querySelector('.op-stap-selector__aside-nav');
    const toolbar = root.querySelector('.op-stap-selector__toolbar');
    if (!logo || !aside || !nav || !toolbar) return;

    let holder = root.querySelector('.op-logo-toolbar-holder');
    if (!holder) { holder = document.createElement('div'); holder.className = 'op-logo-toolbar-holder'; logo.appendChild(holder); }
    if (toolbar.parentElement !== holder) holder.appendChild(toolbar);   // one-unit move = React-safe

    const btns = [...holder.querySelectorAll('.dropdown__button')];
    // btn 0 = "Routedoelen en groepen (n)" -> keep as a labelled TEXT button (the count is useful)
    if (btns[0]) {
      btns[0].classList.add('op-btn--text');
      if (!btns[0].querySelector('.op-btn-icon')) btns[0].insertAdjacentHTML('afterbegin', ICONS.filter);
      btns[0].title = 'Routedoelen en groepen';
    }
    // btn 1 = "Weergaveopties" -> compact ICON button
    if (btns[1]) {
      btns[1].classList.add('op-btn--icon');
      if (!btns[1].querySelector('.op-btn-icon')) btns[1].insertAdjacentHTML('afterbegin', ICONS.sliders);
      btns[1].title = 'Weergaveopties';
    }

    // btn 2 (added by us) = "Exporteer / print" -> compact ICON button
    if (!toolbar.querySelector('.op-export-btn')) {
      const ex = document.createElement('button');
      ex.className = 'dropdown__button op-btn--icon op-export-btn';
      ex.type = 'button';
      ex.title = 'Exporteer / print';
      ex.innerHTML = ICONS.print;
      ex.addEventListener('click', () => runExport(root));
      toolbar.appendChild(ex);
    }

    let sbar = root.querySelector('.op-search-bar');
    if (!sbar) { sbar = document.createElement('div'); sbar.className = 'op-search-bar'; aside.insertBefore(sbar, nav); }
    const search = toolbar.querySelector('.search-box');
    if (search && search.parentElement !== sbar) sbar.appendChild(search);
  }

  /* --- Toggle option inside "Weergaveopties" --- */
  function addOption(root) {
    const cont = root.querySelector('.visualization-options__container');
    if (!cont || cont.querySelector('.op-toel-option')) return;
    const hr = cont.querySelector('hr');
    const lbl = document.createElement('label');
    lbl.className = 'visualization-options__label op-toel-option';
    const cb = document.createElement('input');
    cb.className = 'checkbox checkbox--inverted'; cb.type = 'checkbox'; cb.checked = state.on;
    cb.addEventListener('change', () => { state.on = cb.checked; state.on ? injectAll(root) : removeAll(root); });
    lbl.appendChild(cb);
    lbl.appendChild(document.createTextNode('Toon korte toelichting bij elk doel'));
    hr ? cont.insertBefore(lbl, hr) : cont.appendChild(lbl);
  }

  /* --- Inline "korte toelichting" under every goal --- */
  function getItem(el) {
    const fk = Object.keys(el).find(k => k.startsWith('__reactFiber'));
    if (!fk) return null;
    let f = el[fk], c = 0;
    while (f && c < 25) {
      const p = f.memoizedProps;
      if (p && p.item && typeof p.item === 'object' && p.item.identifier && ('description' in p.item)) return p.item;
      f = f.return; c++;
    }
    return null;
  }

  function inject(g) {
    if (g.querySelector(':scope > .op-inline-toelichting')) return;
    const item = getItem(g);
    if (!item || !item.description) return;
    const anchor = g.querySelector(':scope > .goal__list-content') || g;

    const box = document.createElement('div');
    box.className = 'op-inline-toelichting';

    const label = document.createElement('div');
    label.className = 'op-inline-toelichting__label';
    label.textContent = 'Uitleg:';

    const body = document.createElement('div');
    body.className = 'op-inline-toelichting__body brief-explanation-modal__description';
    body.innerHTML = item.description;
    // The descriptions are flat: "<text><br><strong>Voorbeeld(en):</strong> ...".
    // Turn the <br> before a bold sub-header into a small block gap so headers
    // like "Voorbeeld(en):" / "Richtinggevende woordenschat:" get breathing room
    // (label + value stay on the same line).
    body.querySelectorAll('br').forEach(br => {
      const nx = br.nextElementSibling;
      if (nx && nx.tagName === 'STRONG') {
        const gap = document.createElement('span');
        gap.className = 'op-toel-gap';
        br.replaceWith(gap);
      }
    });

    box.appendChild(label);
    box.appendChild(body);
    anchor.insertAdjacentElement('afterend', box);

    align(g, box, label, item);
  }

  /* Measure the goal's own columns so "Uitleg:" lines up under the number
     and the explanation lines up under the goal text — regardless of number length. */
  function align(g, box, label, item) {
    const content = g.querySelector(':scope > .goal__list-content');
    if (!content) return;
    const leaves = [...content.querySelectorAll('*')].filter(el => !el.children.length && el.textContent.trim());
    const numEl = leaves.find(el => el.textContent.trim() === item.identifier);
    const txtEl = leaves.filter(el => el !== numEl)
      .sort((a, b) => b.textContent.trim().length - a.textContent.trim().length)[0];
    if (!numEl || !txtEl) return;
    const boxLeft = box.getBoundingClientRect().left;
    const numLeft = numEl.getBoundingClientRect().left;
    const txtLeft = txtEl.getBoundingClientRect().left;
    label.style.marginLeft = Math.max(0, numLeft - boxLeft) + 'px';
    label.style.width      = Math.max(0, txtLeft - numLeft) + 'px';
  }

  const injectAll = root => root.querySelectorAll('.goal__list-item').forEach(inject);
  const removeAll = root => root.querySelectorAll('.op-inline-toelichting').forEach(e => e.remove());

  /* --- Collapse group headers that DON'T have a native toggle ---
     The goal list is one flat container of sibling rows (headers, "Nde leerjaar"
     labels, and goals), each header carrying a category__list-item--levelN class.
     level1/2 already collapse natively; we add collapse to the rest (disciplines,
     clusters, leaf groups). Clicking a header hides every following sibling row
     until the next header at the same-or-higher level. */
  function flatListContainer(root) {
    let c = root.querySelector('.goal__list-item');
    if (!c) return null;
    while (c && c.children.length < 5) c = c.parentElement;   // climb to the flat row container
    return c;
  }
  function catLevel(row) {
    const ci = row.querySelector('[class*="category__list-item--level"]');
    if (!ci) return null;
    const m = [...ci.classList].find(x => /category__list-item--level\d/.test(x));
    return m ? +m.replace(/\D/g, '') : null;
  }
  // Year labels ("jongste kleuter (G)", "1ste leerjaar (G)", "3de leerjaar (G)"): v1.4 tags them with a class.
  const isYearTitle = t => !!t.closest('.category__list-item--krc_age_range_item') ||
    /^(jongste kleuter|\d+(de|ste) (kleuter|leerjaar))/.test(t.textContent.trim());
  // Titles like "Begrippen" repeat all over the list, so identify a header by its href.
  const collapseKey = t => {
    const li = t.closest('[data-href]');
    return (li && li.getAttribute('data-href')) || t.textContent.trim();
  };

  // Single pass over the flat rows: hide everything inside a collapsed header's
  // range. Nesting-safe (an outer collapse keeps inner rows hidden regardless of
  // their own state; inner state re-applies when the outer one re-opens).
  function applyCollapse(root) {
    const cont = flatListContainer(root);
    if (!cont) return;
    let collapseLevel = null, inCluster = false;
    for (const row of cont.children) {
      const t = row.querySelector('.category__list-title');
      const real = t && !isYearTitle(t);
      const lv = real ? catLevel(row) : null;
      if (collapseLevel !== null && real && lv !== null && lv <= collapseLevel) collapseLevel = null;
      // A cluster is a closed box: goals after it belong to the parent, not to the collapsed cluster.
      if (collapseLevel !== null && inCluster && !row.querySelector('.op-stap-cluster-row')) collapseLevel = null;
      if (collapseLevel !== null) { row.style.display = 'none'; continue; }
      row.style.display = '';
      if (t) t.classList.toggle('op-collapsed', state.collapsed.has(collapseKey(t)));
      if (real && state.collapsed.has(collapseKey(t))) { collapseLevel = lv; inCluster = !!row.querySelector('.op-stap-cluster-row'); }
    }
  }

  function enhanceCollapse(root) {
    const cont = flatListContainer(root);
    if (!cont) return;
    for (const row of cont.children) {
      const t = row.querySelector('.category__list-title');
      if (!t || isYearTitle(t)) continue;                      // headers only (skip "Nde leerjaar" labels)
      if (row.querySelector('[aria-expanded], button')) continue;  // leave native-collapsible headers alone
      if (catLevel(row) === null) continue;
      if (!t.classList.contains('op-collapsible')) {
        t.classList.add('op-collapsible');
        t.insertAdjacentHTML('afterbegin', '<span class="op-caret" aria-hidden="true"></span>');
        t.addEventListener('click', () => {
          const key = collapseKey(t);
          state.collapsed.has(key) ? state.collapsed.delete(key) : state.collapsed.add(key);
          applyCollapse(root);
        });
      }
    }
    applyCollapse(root);
  }

  /* ===================================================================
     Compact print/export
     The goal list is react-virtuoso virtualized (only ~visible rows in
     the DOM) and lives in NESTED open shadow roots. So: recurse every
     shadow root, auto-scroll the list to render all rows, harvest each
     row (code / checked / text / description) keyed by data-index, then
     render a compact A4 sheet in a new window.
     =================================================================== */

  // Recurse into every nested (open) shadow root.
  function collectAll(node, acc = [], depth = 0) {
    if (depth > 25 || !node) return acc;
    const scope = node.shadowRoot || node;
    if (!scope.querySelectorAll) return acc;
    scope.querySelectorAll('*').forEach(el => {
      acc.push(el);
      if (el.shadowRoot) collectAll(el.shadowRoot, acc, depth + 1);
    });
    return acc;
  }

  const raf2 = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const wait = ms => new Promise(r => setTimeout(r, ms));

  // Find the scrollable list container (crosses shadow boundaries upward).
  function findScroller(root) {
    const all = collectAll(root);
    const goal = all.find(e => e.classList && e.classList.contains('goal__list-item'));
    let n = goal;
    while (n) {
      if (n.scrollHeight > n.clientHeight + 4) {
        const oy = getComputedStyle(n).overflowY;
        if (oy === 'auto' || oy === 'scroll') return n;
      }
      n = n.parentElement || (n.getRootNode && n.getRootNode().host) || null;
    }
    return all.find(e => e.getAttribute && e.getAttribute('data-testid') === 'virtuoso-scroller')
        || all.find(e => e.classList && e.classList.contains('op-stap-selector__main-scroll-wrapper'))
        || null;
  }

  // Classify one virtuoso row wrapper (has data-index).
  function classifyRow(wrap) {
    const els = collectAll(wrap);
    const inCluster = els.some(e => e.classList && e.classList.contains('op-stap-cluster-row'));   // row sits in a boxed cluster
    const title = els.find(e => e.classList && e.classList.contains('category__list-title'));
    if (title) {
      const txt = (title.innerText || '').replace(/\s+/g, ' ').trim();
      if (!txt) return null;
      if (isYearTitle(title)) return { kind: 'year', title: txt };
      const ci = els.find(e => e.classList && [...e.classList].some(c => /category__list-item--level\d/.test(c)));
      let level = null;
      if (ci) { const m = [...ci.classList].find(c => /category__list-item--level\d/.test(c)); level = m ? +m.replace(/\D/g, '') : null; }
      // A header the user folded shut in Op.stap: its goals aren't in the list, so we can't export them.
      const collapsed = els.some(e => e.classList && e.classList.contains('category__list-button') && e.getAttribute('aria-expanded') === 'false');
      return { kind: 'header', level, title: txt, inCluster, collapsed };
    }
    const input = els.find(e => e.tagName === 'INPUT' && e.type === 'checkbox' && (e.className || '').includes('checkbox'));
    if (input) {
      const goalEl = els.find(e => e.classList && e.classList.contains('goal__list-item')) || wrap;
      const item = getItem(goalEl);
      const raw = (goalEl.innerText || '').replace(/\s+/g, ' ').trim();
      const code = (raw.match(/\d\.\d\.GL[\d.]+/) || [])[0] || (item && item.identifier) || null;
      let text = raw;
      if (code) text = raw.replace(code, '').trim();
      if (!text && item && item.title) text = item.title;
      const href = input.id || (goalEl.getAttribute && goalEl.getAttribute('data-href')) || '';
      return { kind: 'goal', inCluster, year: (item && item.ageRange && item.ageRange.title) || '', code, checked: !!input.checked, text, desc: (item && item.description) || '', href, type: '', md: '' };
    }
    return null;   // empty/placeholder wrapper (not yet rendered)
  }

  // Scroll the list top->bottom, harvesting rows by data-index (dedup).
  async function harvestRows(root, onProgress) {
    const sc = findScroller(root);
    if (!sc) throw new Error('lijst-container niet gevonden');
    const orig = sc.scrollTop;
    const map = new Map();
    const step = Math.max(200, Math.floor(sc.clientHeight * 0.8));
    sc.scrollTop = 0;
    await raf2(); await wait(40);

    const scan = () => collectAll(root).forEach(e => {
      if (!e.getAttribute) return;
      const di = e.getAttribute('data-index');
      if (di === null || map.has(+di)) return;
      const info = classifyRow(e);
      if (info) map.set(+di, { index: +di, ...info });
    });

    let guard = 0;
    while (guard++ < 600) {
      scan();
      const max = sc.scrollHeight - sc.clientHeight;
      onProgress(max > 0 ? Math.min(0.99, sc.scrollTop / max) : 1);
      if (sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 2) break;
      sc.scrollTop = Math.min(sc.scrollTop + step, sc.scrollHeight);
      await raf2(); await wait(30);
    }
    scan();                       // final pass at the bottom
    sc.scrollTop = orig;
    onProgress(1);
    return [...map.values()].sort((a, b) => a.index - b.index);
  }

  /* --- progress modal --- */
  function showProgress(root) {
    let m = root.querySelector('.op-export-modal');
    if (!m) {
      m = document.createElement('div');
      m.className = 'op-export-modal';
      m.innerHTML =
        '<div class="op-export-card">' +
          '<div class="op-export-title">Doelen verzamelen…</div>' +
          '<div class="op-export-bar"><div class="op-export-fill"></div></div>' +
          '<div class="op-export-pct">0%</div>' +
        '</div>';
      root.appendChild(m);
    }
    m.querySelector('.op-export-title').textContent = 'Doelen verzamelen…';
    m.style.display = 'flex';
    return m;
  }
  function updateProgress(root, p) {
    const m = root.querySelector('.op-export-modal');
    if (!m) return;
    const pct = Math.round(p * 100);
    m.querySelector('.op-export-fill').style.width = pct + '%';
    m.querySelector('.op-export-pct').textContent = pct + '%';
  }
  function setProgressTitle(root, txt) {
    const m = root.querySelector('.op-export-modal');
    if (m) m.querySelector('.op-export-title').textContent = txt;
  }
  function hideProgress(root) {
    const m = root.querySelector('.op-export-modal');
    if (m) m.style.display = 'none';
  }

  /* --- build the domain/subdomain/group/goal tree from ordered rows ---
     Clusters ("Begrippen") are boxes inside a group, and loose goals can follow them,
     so a cluster is a property of its goals rather than a group of its own. */
  function buildTree(rows) {
    const levels = [...new Set(rows.filter(r => r.kind === 'header' && r.level != null).map(r => r.level))].sort((a, b) => a - b);
    const [domainLv, subLv] = levels;
    const tree = []; let dom = null, sub = null, grp = null, cluster = null, year = null;
    const ensureDom = () => { if (!dom) { dom = { name: '', subs: [] }; tree.push(dom); } };
    const ensureSub = () => { ensureDom(); if (!sub) { sub = { name: '', groups: [] }; dom.subs.push(sub); } };
    const ensureGrp = () => { ensureSub(); if (!grp) { grp = { name: '', goals: [] }; sub.groups.push(grp); } };

    for (const r of rows) {
      if (r.kind === 'year') { year = r.title; continue; }
      if (r.kind === 'header') {
        year = null; cluster = null;
        const role = r.level === domainLv ? 'domain' : r.level === subLv ? 'sub' : 'group';
        if (role === 'domain') { dom = { name: r.title, collapsed: r.collapsed, subs: [] }; tree.push(dom); sub = null; grp = null; }
        else if (role === 'sub') { ensureDom(); sub = { name: r.title, collapsed: r.collapsed, groups: [] }; dom.subs.push(sub); grp = null; }
        else if (r.inCluster) { ensureGrp(); cluster = { name: r.title }; }
        else { ensureSub(); grp = { name: r.title, collapsed: r.collapsed, goals: [] }; sub.groups.push(grp); }
        continue;
      }
      if (r.kind === 'goal') { ensureGrp(); r.year = r.year || year; r.cluster = r.inCluster ? cluster : null; grp.goals.push(r); }
    }
    return tree;
  }

  // Drop headings that have no goals for the current filter. Folded sections stay, so the
  // worksheet can say that their goals are missing.
  function pruneEmpty(tree) {
    return tree.map(d => ({ ...d, subs: d.subs
      .map(s => ({ ...s, groups: s.groups.filter(g => g.goals.length || g.collapsed) }))
      .filter(s => s.groups.length || s.collapsed) }))
      .filter(d => d.subs.length || d.collapsed);
  }

  // Keep only checked goals; prune empty groups/subs/domains.
  function filterChecked(tree) {
    const out = [];
    for (const d of tree) {
      const subs = [];
      for (const s of d.subs) {
        const groups = [];
        for (const g of s.groups) {
          const goals = g.goals.filter(x => x.checked);
          if (goals.length) groups.push({ ...g, goals });
        }
        if (groups.length) subs.push({ ...s, groups });
      }
      if (subs.length) out.push({ ...d, subs });
    }
    return out;
  }

  // Op.stap descriptions are flat HTML: "<text><br><strong>Voorbeeld(en):</strong> …".
  // Split them on those bold labels into blocks the worksheet can show or hide separately.
  // Text before the first label is the explanation; other bold text stays in its own block.
  const DESC_SECTIONS = [
    ['toel', /^Toelichting\s*:?$/],
    ['vb',   /^Voorbeeld(en|\(en\))?\s*:?$/],
    ['wsch', /^Richtinggevende woordenschat\s*:?$/]
  ];
  function parseDesc(html) {
    if (!html) return '';
    const d = document.createElement('div');
    d.innerHTML = html;
    const secs = [];
    const open = name => { const el = document.createElement('div'); el.className = 'sec sec-' + name; secs.push(el); return el; };
    let cur = open('toel');
    for (const n of [...d.childNodes]) {
      if (/^(STRONG|B)$/.test(n.nodeName)) {
        const txt = n.textContent.replace(/\s+/g, ' ').trim();
        const hit = DESC_SECTIONS.find(([, re]) => re.test(txt));
        if (hit) cur = open(hit[0]);
      }
      cur.appendChild(n);
    }
    // Blocks bring their own spacing, so drop the line breaks around them.
    const blank = n => n && (n.nodeName === 'BR' || (n.nodeType === 3 && !n.textContent.trim()));
    for (const el of secs) {
      while (blank(el.firstChild)) el.firstChild.remove();
      while (blank(el.lastChild)) el.lastChild.remove();
    }
    return secs.filter(el => el.childNodes.length).map(el => el.outerHTML).join('');
  }

  function goalHTML(g) {
    const desc = parseDesc(g.desc);
    const lj = (String(g.code || '').match(/GL(\d)/) || [])[1];
    const label = g.year || (lj ? lj + (lj === '1' ? 'ste' : 'de') + ' lj' : '');
    const tags = label ? '<span class="lj">' + esc(label) + '</span>' : '';
    const md = g.md ? '<div class="mdlink">MD: ' + esc(g.md) + '</div>' : '';
    return '<div class="goal"><div class="line"><span class="box"></span>' +
      '<span class="num">' + esc(g.code || '') + '</span>' +
      '<span class="txt">' + esc(g.text) + '</span>' + tags + '</div>' +
      (desc ? '<div class="desc">' + desc + '</div>' : '') + md +
      '</div>';
  }

  // Render a group's goals, boxing each run that belongs to the same cluster.
  function goalsHTML(goals) {
    let out = '';
    for (let i = 0; i < goals.length;) {
      const c = goals[i].cluster;
      let run = '';
      while (i < goals.length && goals[i].cluster === c) run += goalHTML(goals[i++]);
      run = '<div class="goals">' + run + '</div>';
      out += c ? '<div class="cluster"><h5>' + esc(c.name) + '</h5>' + run + '</div>' : run;
    }
    return out;
  }

  // School order: kleuters, leerjaren, then the phases and other groups as they come.
  function yearRank(y) {
    const n = +(y.match(/\d+/) || [0])[0];
    return /kleuter/.test(y) ? n : /leerjaar/.test(y) ? 10 + n : /^Fase/.test(y) ? 20 + n : 30;
  }

  function docMeta(root, tree) {
    const domains = tree.map(d => d.name).filter(Boolean).join(', ') || 'Doelen';
    const date = new Date().toLocaleDateString('nl-BE');
    const aside = root.querySelector('.op-stap-selector__aside');
    const sideW = Math.round((aside && aside.getBoundingClientRect().width) || 300);
    const years = [...new Set(allGoals(tree).map(g => g.year).filter(Boolean))].sort((a, b) => yearRank(a) - yearRank(b));
    // "3de leerjaar (G)", "Fase 1 (P)" -> "G Routedoelen: 3de leerjaar · P Routedoelen: Fase 1"
    const sets = new Map();
    for (const y of years) {
      const [, name, set] = y.match(/^(.*?)\s*\((.)\)$/) || [null, y, ''];
      sets.set(set, [...(sets.get(set) || []), name]);
    }
    const context = [...sets].map(([set, names]) => (set ? set + ' Routedoelen: ' : '') + names.join(', ')).join(' · ');
    const v = root.querySelector('.version-picker');
    const version = ((v && v.textContent.match(/V\d+(\.\d+)*/i)) || [''])[0];
    const fileName = 'Op.stap - ' + domains + ' - ' + date.replace(/\//g, '-');
    return { domains, date, sideW, context, version, fileName, multiYear: years.length > 1 };
  }

  // Runs INSIDE the worksheet iframe (serialised with toString, so it can't use anything from this
  // file). Applies the settings and remembers the ones the user changed.
  function worksheetUI() {
    const KEY = 'op-stap-export-settings';
    const b = document.body, $ = id => document.getElementById(id);
    const multi = b.hasAttribute('data-multi-year');
    // Several years on one sheet need the label, so that case has its own remembered value.
    const keyOf = el => el.id === 't-lj' && multi ? 't-lj-multi' : el.id;
    const controls = [...document.querySelectorAll('.side input,.side select')];
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* no storage: use defaults */ }
    const remember = el => {
      saved[keyOf(el)] = el.type === 'checkbox' ? el.checked : el.value;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* not remembered */ }
    };

    function fit() {
      const s = document.querySelector('.sheet'), sc = document.querySelector('.scaler'), mn = document.querySelector('.main');
      s.style.transform = 'none'; sc.style.height = 'auto';
      const pageH = (b.classList.contains('landscape') ? 210 : 297) * 96 / 25.4;
      const scale = Math.max(.3, Math.min(2, (mn.clientHeight - 40) / pageH));
      s.style.transformOrigin = 'top center'; s.style.transform = 'scale(' + scale + ')';
      sc.style.height = (s.offsetHeight * scale) + 'px';
    }

    function apply() {
      const on = id => $(id).checked, cls = (name, v) => b.classList.toggle(name, v);
      const tight = on('t-tight'), landscape = $('t-orient').value === 'landscape';
      cls('no-toel', !on('t-toel')); cls('no-vb', !on('t-vb')); cls('no-wsch', !on('t-wsch')); cls('wide-desc', on('t-wide')); cls('short-goals', tight || (!on('t-toel') && !on('t-vb')));
      cls('no-box', !on('t-box')); cls('show-leerjaar', on('t-lj')); cls('show-md', on('t-md'));
      cls('tight', tight); cls('page-per-sub', on('t-page')); cls('landscape', landscape);
      cls('cols-2', $('t-cols').value === '2');
      cls('size-s', $('t-size').value === 's'); cls('size-l', $('t-size').value === 'l');
      ['t-toel', 't-vb', 't-wsch', 't-wide'].forEach(id => { $(id).disabled = tight; });   // checklist hides all explanation
      // Footer lives in the page margin: page counters only work there, and it can't overlap the goals.
      const foot = 'font:8pt "Open Sans",sans-serif;color:#66727e;';
      const str = t => '"' + t.replace(/["\\]/g, '\\$&') + '"';
      $('orient').textContent = '@page{size:A4 ' + (landscape ? 'landscape' : 'portrait') + ';margin:11mm 12mm 14mm;' +
        '@bottom-left{content:' + str(b.dataset.foot) + ';' + foot + '}' +
        '@bottom-right{content:"Pagina " counter(page) " / " counter(pages);white-space:nowrap;' + foot + '}}';
      const title = $('t-title').value.trim();
      $('doc-title').textContent = title || 'op.stap';
      $('doc-brand').textContent = (title ? 'op.stap – ' : '') + 'leerroutes voor iedereen';
      document.title = title || b.dataset.file;                                 // suggested PDF file name
      fit();
    }

    controls.forEach(el => {
      const v = saved[keyOf(el)];
      if (v !== undefined) { if (el.type === 'checkbox') el.checked = !!v; else el.value = v; }
      if (el.tagName === 'SELECT' && el.selectedIndex < 0) el.selectedIndex = 0;
      el.addEventListener(el.type === 'text' ? 'input' : 'change', () => {
        remember(el);
        if (el.id === 't-tight' && el.checked) { $('t-cols').value = '2'; remember($('t-cols')); }
        apply();
      });
    });
    $('t-reset').addEventListener('click', () => {
      saved = {};
      try { localStorage.removeItem(KEY); } catch (e) { /* nothing stored */ }
      controls.forEach(el => {
        if (el.type === 'checkbox') el.checked = el.defaultChecked;
        else if (el.tagName === 'SELECT') el.value = ([...el.options].find(o => o.defaultSelected) || el.options[0]).value;
        else el.value = '';
      });
      apply();
    });
    window.addEventListener('resize', fit);
    // The browser may name the PDF after the page around this frame, so lend it our title while printing.
    let pageTitle = null;
    window.addEventListener('beforeprint', () => { pageTitle = window.parent.document.title; window.parent.document.title = document.title; });
    window.addEventListener('afterprint', () => { if (pageTitle !== null) window.parent.document.title = pageTitle; pageTitle = null; });
    document.fonts.addEventListener('loadingdone', fit);   // the web font loads without blocking the page
    apply(); setTimeout(fit, 150);
  }

  function renderDoc(tree, meta) {
    let body = '', nav = '';
    const attr = t => esc(t).replace(/"/g, '&quot;');
    const folded = x => x.collapsed ? '<p class="folded">Ingeklapt in Op.stap: deze doelen staan niet op dit blad.</p>' : '';
    tree.forEach((d, di) => {
      const dId = 'sec-d' + di;
      nav += '<a class="nav-dom" href="#' + dId + '">' + esc(d.name || meta.domains) + '</a>';
      body += '<h2 class="domain" id="' + dId + '">' + esc(d.name || meta.domains) + '</h2>' + folded(d);
      d.subs.forEach((s, si) => {
        const sId = dId + 's' + si;
        if (s.name) {
          nav += '<a class="nav-sub" href="#' + sId + '">' + esc(s.name) + '</a>';
          body += '<h3 class="subdomain" id="' + sId + '">' + esc(s.name) + '</h3>' + folded(s);
        }
        for (const g of s.groups) {
          if (g.name) body += '<h4 class="group">' + esc(g.name) + '</h4>' + folded(g);
          body += goalsHTML(g.goals);
        }
      });
    });
    const P = PALETTE;
    return '<!doctype html><html lang="nl"><head><meta charset="utf-8">' +
      '<title>Op.stap – compacte export</title>' +
      '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
      '<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700;800&display=swap" rel="stylesheet" media="print" onload="this.media=\'all\'">' +
      '<style>' +
      ':root{--teal:' + P.teal + ';--teal-med:#1F9AA6;--magenta:' + P.magenta + ';--ink:' + P.ink + ';--muted:' + P.muted + ';--line:' + P.line + ';--tint:' + P.tint + ';--panel:' + P.panel + ';--sidebg:#F8F9FA;--paper:#fff;}' +
      '*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact;}html,body{margin:0;}' +
      'body{font-family:"Open Sans",system-ui,"Segoe UI",sans-serif;color:var(--ink);background:var(--panel);font-size:10px;line-height:1.35;}' +
      '.app{display:flex;align-items:stretch;min-height:100vh;}' +
      '.side{position:sticky;top:0;flex:0 0 ' + meta.sideW + 'px;width:' + meta.sideW + 'px;height:100vh;overflow:hidden;display:flex;flex-direction:column;background:var(--sidebg);box-shadow:3px 0 10px 2px rgba(0,0,0,.10);}' +
      '.side .brand{padding:20px 20px 20px 32px;background:#fff;box-shadow:0 4px 8px 0 rgba(0,0,0,.05);position:relative;z-index:1;}' +
      '.side .brand svg{display:block;height:26px;width:auto;}' +
      '.side .sec-h{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;color:#9aa4ad;padding:18px 20px 6px 32px;}' +
      '.side .opts{padding-bottom:10px;border-bottom:1px solid var(--line);flex:0 1 auto;min-height:0;overflow-y:auto;}' +
      '.side .opt{display:flex;align-items:center;gap:11px;padding:6px 20px 6px 32px;font-size:15px;color:var(--ink);cursor:pointer;user-select:none;}' +
      '.side .opt:hover{background:#fff;}' +
      '.side .opt input{accent-color:var(--teal);width:17px;height:17px;margin:0;}' +
      '.side .opt.opt-row{justify-content:space-between;cursor:default;}' +
      '.side .opt.opt-row:hover{background:none;}' +
      '.side .opt select{font:inherit;font-size:14px;padding:4px 10px;border-radius:6px;border:1px solid var(--line);background:#fff;}' +
      '.side .opt input[type=text]{flex:1 1 auto;min-width:0;width:100%;height:auto;font:inherit;font-size:14px;padding:5px 10px;border-radius:6px;border:1px solid var(--line);background:#fff;color:var(--ink);}' +
      '.side .opt:has(input:disabled){opacity:.45;cursor:default;}' +
      '.side .opt-h{padding:10px 20px 2px 32px;font-size:12px;font-weight:700;color:#66727e;}' +
      '.side .reset{display:block;margin:8px 0 0 32px;padding:0;border:none;background:none;font:inherit;font-size:12px;color:#66727e;text-decoration:underline;cursor:pointer;}' +
      '.side .spacer{flex:1 1 auto;}' +
      '.side .foot{padding:0;border-top:1px solid var(--line);background:#fff;}' +
      '.side .printbtn{width:100%;background:var(--magenta);color:#fff;border:none;border-radius:0;padding:16px 20px;font:inherit;font-size:15px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;}' +
      '.side .printbtn:hover{filter:brightness(1.08);}' +
      '.main{flex:1 1 auto;min-width:0;height:100vh;overflow:auto;}' +
      '.scaler{display:flex;justify-content:center;padding:20px 20px 40px;}' +
      '.sheet{background:var(--paper);width:210mm;min-height:297mm;margin:0;padding:11mm 12mm;box-shadow:0 2px 14px rgba(0,0,0,.12);}' +
      'body.landscape .sheet{width:297mm;min-height:210mm;}' +
      '.dochead{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid var(--ink);padding-bottom:7px;margin-bottom:11px;}' +
      '.dochead h1{font-size:18pt;line-height:1.2;font-weight:800;margin:0 0 1px;letter-spacing:.2px;overflow-wrap:anywhere;}' +
      '.dochead .sub{font-size:9pt;color:var(--muted);}' +
      '.dochead .meta{flex:none;margin-left:16px;font-size:9pt;color:var(--muted);text-align:right;white-space:nowrap;}.dochead .who{font-size:11pt;font-weight:700;margin-top:3px;}' +
      'h2.domain{font-size:13pt;font-weight:700;color:#fff;background:var(--teal-med);margin:14px 0 6px;padding:5px 10px;border-radius:4px;}' +
      'h2.domain:first-of-type{margin-top:0;}' +
      'h3.subdomain{position:relative;font-size:12pt;font-weight:700;color:var(--ink);background:#d5eef3;border-left:7px solid var(--teal-med);margin:16px 0 4px;padding:4px 10px;}' +
      'h4.group{font-size:11pt;font-weight:700;color:var(--ink);border-bottom:2px solid var(--teal);margin:10px 0 3px;padding:0 0 2px;}h4.group + .goals{border-top:none;}.folded{margin:3px 0 6px;font-size:9.5pt;font-style:italic;color:#66727e;}' +
      '.goals{border-top:1px solid var(--line);}' +
      '.cluster{border:1px solid #c3c8cb;border-radius:3px;margin:3px 1px 6px 0;padding:0 6px;box-decoration-break:clone;-webkit-box-decoration-break:clone;}' +
      '.cluster h5{font-size:10pt;font-weight:700;color:var(--ink);background:var(--panel);margin:0 -6px;padding:2px 6px;}' +
      '.cluster .goal:last-child{border-bottom:none;}' +
      'body{--indent:106px;}body.no-box{--indent:82px;}body.wide-desc,body.cols-2.show-leerjaar{--indent:24px;}body.no-box.wide-desc,body.no-box.cols-2.show-leerjaar{--indent:0px;}' +
      '.goal{padding:4px 0;border-bottom:1px solid var(--line);}.goal .desc,.goal .mdlink{margin-left:var(--indent);}' +
      '.goal .line{display:grid;grid-template-columns:[box] 24px [num] 82px [txt] 1fr [lj] auto [end];align-items:start;}' +
      '.goal .box{grid-column:box;width:13px;height:13px;border:1px solid #9aa4ad;border-radius:2px;margin-top:3px;}' +
      '.goal .num{grid-column:num;font-variant-numeric:tabular-nums;color:var(--teal-med);font-weight:600;font-size:10pt;white-space:nowrap;margin-top:1px;}' +
      '.goal .txt{grid-column:txt;font-size:11pt;}' +
      '.goal .lj{display:none;grid-column:lj;margin:2px 0 0 8px;white-space:nowrap;padding:0 5px;border-radius:4px;font-size:8.5pt;font-weight:700;background:var(--tint);color:var(--teal-med);}' +
      'body.show-leerjaar .goal .lj{display:block;}' +
      '.goal .mdlink{display:none;font-size:9pt;color:#8a929b;margin-top:2px;}' +
      'body.show-md .goal .mdlink{display:block;}' +
      '.goal .desc{font-size:10pt;font-style:italic;color:var(--muted);margin-top:2px;line-height:1.3;}' +
      '.goal .desc b,.goal .desc strong{font-style:normal;color:#4a555f;font-weight:700;}' +
      '.goal .desc .sec + .sec{margin-top:.4em;}' +
      'body.no-toel .sec-toel,body.no-vb .sec-vb,body.no-wsch .sec-wsch{display:none;}' +
      'body.size-s #out{zoom:.8;}body.size-l #out{zoom:1.15;}' +
      '@media screen{body.page-per-sub h2.domain ~ h3.subdomain ~ h3.subdomain{margin-top:44px;}body.page-per-sub h2.domain ~ h3.subdomain ~ h3.subdomain::before{content:"";position:absolute;left:-7px;right:0;top:-23px;border-top:2px dashed #c3c8cb;}}' +
      '.goal ul{margin:1px 0 0;padding-left:18px;}' +
      '.goal li{font-size:10pt;font-style:italic;color:var(--muted);}' +
      'body.cols-2 .goals{column-count:2;column-gap:9mm;column-rule:1px solid var(--line);}' +
      'body.no-box .goal .line{grid-template-columns:[box num] 82px [txt] 1fr [lj] auto [end];}body.cols-2.show-leerjaar .goal .txt{grid-column:num/end;grid-row:2;}body.no-box .goal .box{display:none;}' +
      'body.tight .goal{padding:1.5px 0;}body.tight .goal .desc{display:none;}' +
      '@media print{body{background:#fff;}.toolbar,.side{display:none !important;}.app{display:block;}.main{padding:0;height:auto;overflow:visible;}.scaler{display:block;padding:0;height:auto !important;}.sheet{width:auto;min-height:0;margin:0;padding:0;box-shadow:none;transform:none !important;}h2.domain,h3.subdomain,h4.group,.cluster h5{break-after:avoid;}' +
      /* long explanations may run on to the next page, but a goal keeps the first lines of its text with it */
      'body.short-goals .goal,.goal:not(:has(.desc)),.goal .line,.goal li,.goal .mdlink{break-inside:avoid;}.goal .line{break-after:avoid;}.goal .desc{orphans:3;widows:3;}.goal .desc ul{break-before:avoid;}' +
      'body.page-per-sub h3.subdomain{break-before:page;}body.page-per-sub h2.domain + h3.subdomain{break-before:auto;}body.page-per-sub h2.domain:not(:first-child){break-before:page;}' +
      '}' +
      '</style>' +
      '<style id="orient"></style>' +
      '</head><body data-file="' + attr(meta.fileName) + '" data-foot="' +
        attr([meta.date, meta.version && 'Leerplanversie ' + meta.version, meta.domains, meta.context].filter(Boolean).join(' · ')) + '"' + (meta.multiYear ? ' data-multi-year' : '') + '>' +
      '<div class="app"><aside class="side">' +
        '<div class="brand">' + LOGO_SVG + '</div>' +
        '<div class="sec-h">Weergave</div>' +
        '<div class="opts">' +
          '<div class="opt"><input type="text" id="t-title" maxlength="120" placeholder="Eigen titel, bv. 3A – Herfst" aria-label="Eigen titel"></div>' +
          '<div class="opt-h">Uitleg bij elk doel</div>' +
          '<label class="opt"><input type="checkbox" id="t-toel" checked> Toelichting</label>' +
          '<label class="opt"><input type="checkbox" id="t-vb" checked> Voorbeelden</label>' +
          '<label class="opt"><input type="checkbox" id="t-wsch" checked> Woordenschat</label>' +
          '<label class="opt"><input type="checkbox" id="t-wide"> Uitleg over volle breedte</label>' +
          '<div class="opt-h">Doelen</div>' +
          '<label class="opt"><input type="checkbox" id="t-box" checked> Aankruisvakjes</label>' +
          '<label class="opt"><input type="checkbox" id="t-lj"' + (meta.multiYear ? ' checked' : '') + '> Toon leerjaar</label>' +
          '<label class="opt"><input type="checkbox" id="t-md"> Toon MD-link</label>' +
          '<label class="opt"><input type="checkbox" id="t-tight"> Checklist (dicht)</label>' +
          '<div class="opt-h">Pagina</div>' +
          '<label class="opt"><input type="checkbox" id="t-page"> Elk domein op nieuwe pagina</label>' +
          '<div class="opt opt-row"><span>Tekstgrootte</span><select id="t-size" aria-label="Tekstgrootte"><option value="s">Klein</option><option value="m" selected>Normaal</option><option value="l">Groot</option></select></div>' +
          '<div class="opt opt-row"><span>Kolommen</span><select id="t-cols" aria-label="Kolommen"><option value="1">1</option><option value="2">2</option></select></div>' +
          '<div class="opt opt-row"><span>Oriëntatie</span><select id="t-orient" aria-label="Oriëntatie"><option value="portrait">Staand</option><option value="landscape">Liggend</option></select></div>' +
          '<button type="button" class="reset" id="t-reset">Standaardinstellingen</button>' +
        '</div>' +
        '<div class="spacer"></div>' +
        '<div class="foot"><button class="printbtn" onclick="window.print()">' + ICONS.print.replace('op-btn-icon', 'op-btn-icon" style="width:16px;height:16px') + ' Print / PDF</button></div>' +
      '</aside><div class="main"><div class="scaler">' +
      '<div class="sheet"><div class="dochead"><div>' +
        '<h1 id="doc-title">op.stap</h1>' +
        '<div class="sub"><span id="doc-brand">leerroutes voor iedereen</span></div>' +
        (meta.context ? '<div class="who">' + esc(meta.context) + '</div>' : '') +
      '</div><div class="meta">' + (meta.version ? 'Leerplanversie ' + esc(meta.version) + '<br>' : '') + esc(meta.date) + '</div></div>' +
      '<div id="out">' + body + '</div></div>' +
      '</div></div></div>' +
      '<script>(' + worksheetUI + ')();<\/script></body></html>';
  }

  /* --- Enrich goals with type + minimumdoel from the preloaded snapshot ---
     The whole dataset is loaded once at page start; no per-goal fetch. We hit the
     krcItems snapshot once, then resolve type (walk parentHref to the nearest
     KRC_GOAL_SET_ITEM) and MD (goal.minimumGoals[0] -> /agodi/… uniqueCode+title)
     locally. Running in MAIN world = page context, so page CORS to cached-api applies. */
  const SNAP_API = 'https://cached-api.katholiekonderwijs.vlaanderen';
  const SNAP_DOC = 'bdc19260-bd4c-46a8-8009-b2a54f381120';   // op.stap reference-frame id (may rotate)
  let _snapshot = null;   // cached byHref map across exports

  const stripHtml = s => (s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

  const unwrap = x => (x && x.$$expanded) ? x.$$expanded : x;

  async function getSnapshot() {
    if (_snapshot) return _snapshot;
    const url = SNAP_API + '/documents/' + SNAP_DOC + '/snapshots/latest/krcItems';
    const data = await (await fetch(url, { credentials: 'include' })).json();
    // Response may be a bare array or an SRI-style { results: [{href,$$expanded}] }.
    const list = (Array.isArray(data) ? data : (data.results || data.items || [])).map(unwrap).filter(Boolean);
    _snapshot = new Map(list.map(it => [it.href, it]));
    return _snapshot;
  }

  function goalTypeFromSnapshot(goal, byHref) {
    let p = goal;
    for (let i = 0; i < 12 && p; i++) {
      if (p.type === 'KRC_GOAL_SET_ITEM') return p.identifier;   // G / P / S / + / V / A / Z
      p = p.parentHref ? byHref.get(p.parentHref) : null;
    }
    return '';
  }

  async function enrichFromSnapshot(goals, onProgress) {
    let byHref;
    try { byHref = await getSnapshot(); }
    catch (e) { console.warn('[op-stap export] snapshot ophalen mislukt — type/MD overgeslagen', e); return; }
    console.log('[op-stap export] snapshot items:', byHref.size);

    // Resolve type + collect distinct MD hrefs.
    const mdHrefs = new Set();
    let matched = 0;
    for (const g of goals) {
      const snap = g.href && byHref.get(g.href);
      if (!snap) { console.warn('[op-stap export] geen snapshot-match voor', g.href, g.code); continue; }
      matched++;
      g.type = goalTypeFromSnapshot(snap, byHref) || '';
      const md = (snap.minimumGoals || [])[0];
      if (md) { g._md = md; mdHrefs.add(md); }
    }
    console.log('[op-stap export] goals:', goals.length, 'matched:', matched, 'distinct MDs:', mdHrefs.size);

    // Fetch each distinct MD once.
    const mdCache = new Map();
    const list = [...mdHrefs];
    let done = 0;
    await Promise.all(list.map(async href => {
      try {
        const md = unwrap(await (await fetch(SNAP_API + href, { credentials: 'include' })).json());
        mdCache.set(href, ((md.uniqueCode || '') + ' ' + stripHtml(md.title)).trim());
      } catch (e) { mdCache.set(href, ''); }
      if (onProgress) onProgress(list.length ? ++done / list.length : 1);
    }));

    for (const g of goals) { if (g._md) { g.md = (mdCache.get(g._md) || '').trim(); delete g._md; } }
  }

  // Flatten every goal object out of the built tree (post-filter).
  function allGoals(tree) {
    const out = [];
    for (const d of tree) for (const s of d.subs) for (const g of s.groups) out.push(...g.goals);
    return out;
  }

  // Open the export as a full-screen overlay (iframe) on top of the page.
  function openOverlay(root, doc) {
    const old = root.querySelector('.op-export-overlay');
    if (old) old.remove();
    const ov = document.createElement('div');
    ov.className = 'op-export-overlay';
    const frame = document.createElement('iframe');
    frame.className = 'op-export-frame';
    const close = document.createElement('button');
    close.className = 'op-export-close';
    close.type = 'button';
    close.title = 'Sluiten (Esc)';
    close.innerHTML = '&times;';
    const remove = () => { ov.remove(); document.removeEventListener('keydown', onKey, true); };
    const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); remove(); } };
    close.addEventListener('click', remove);
    document.addEventListener('keydown', onKey, true);
    ov.appendChild(frame);
    ov.appendChild(close);
    root.appendChild(ov);
    const d = frame.contentWindow.document;
    d.open(); d.write(doc); d.close();   // Print button inside prints just this frame
  }

  async function runExport(root) {
    try {
      showProgress(root);
      const rows = await harvestRows(root, p => updateProgress(root, p));
      const goals = rows.filter(r => r.kind === 'goal');
      if (!goals.length) { hideProgress(root); alert('Geen doelen gevonden om te exporteren.'); return; }
      let tree = buildTree(rows);
      tree = goals.some(g => g.checked) ? filterChecked(tree) : pruneEmpty(tree);
      setProgressTitle(root, 'Minimumdoelen laden…');
      updateProgress(root, 0);
      await enrichFromSnapshot(allGoals(tree), p => updateProgress(root, p));
      const meta = docMeta(root, tree);
      const doc = renderDoc(tree, meta);
      hideProgress(root);
      openOverlay(root, doc);
    } catch (e) {
      hideProgress(root);
      console.error('[op-stap export]', e);
      alert('Export mislukt: ' + (e && e.message ? e.message : e));
    }
  }

  /* --- styles --- */
  function injectStyle(root) {
    if (root.querySelector('#op-enh-final')) return;
    const st = document.createElement('style');
    st.id = 'op-enh-final';
    st.textContent = `
      .op-stap-selector__aside{overflow:visible !important;container-type:inline-size;}   /* let dropdown panels escape + enable container query */

      /* --- Logo left, buttons right; tighter logo row ---
         .app-logo is a COLUMN flexbox natively, which is why the controls
         stacked under (and overlapped) the logo. Force a single centered row. */
      .app-logo{position:relative !important;display:flex !important;flex-direction:row !important;flex-wrap:nowrap !important;
        justify-content:flex-start !important;align-items:center !important;gap:12px !important;
        padding:8px 12px 8px 32px !important;}                              /* was column + 24px top/bottom */
      .app-logo .app-logo__heading{flex:0 0 auto !important;margin:0 !important;}
      .op-logo-toolbar-holder{margin-left:auto;flex:0 0 auto;}
      .op-logo-toolbar-holder .dropdown{display:inline-flex !important;width:auto !important;min-width:0 !important;flex:0 0 auto !important;}
      .op-logo-toolbar-holder .op-stap-selector__toolbar{display:flex !important;gap:6px !important;padding:0 !important;width:auto !important;min-width:0 !important;align-items:center !important;
        position:static !important;margin:0 !important;background:none !important;border:none !important;border-radius:0 !important;box-shadow:none !important;}
      /* v1.4 sizes toolbar children with :nth-child flex rules; our third child is the print button, not the search box */
      .op-logo-toolbar-holder .op-stap-selector__toolbar > *{flex:0 0 auto !important;}
      .op-logo-toolbar-holder .search-box{display:none !important;}         /* search lives below, not here */
      .op-logo-toolbar-holder .dropdown__button{height:34px;min-width:0 !important;border:1px solid var(--op-stap-color-gray-medium,#d7dbe0) !important;border-radius:8px;
        background:var(--op-stap-color-surface,#fff);display:inline-flex !important;align-items:center;justify-content:center;gap:6px;cursor:pointer;color:var(--op-stap-color-gray-darkest,#334);}
      .op-logo-toolbar-holder .dropdown__button:hover{background:var(--op-stap-color-gray-light,#f2f4f7);}
      .op-logo-toolbar-holder .dropdown__button > svg:not(.op-btn-icon){display:none !important;}   /* hide the caret */
      .op-logo-toolbar-holder .op-btn-icon{display:block !important;width:18px !important;height:18px !important;pointer-events:none;flex:none;}
      /* icon-only button (Weergaveopties) */
      .op-logo-toolbar-holder .op-btn--icon{width:34px;padding:0 !important;font-size:0 !important;}
      .op-logo-toolbar-holder .op-btn--icon > span{display:none !important;}
      /* text button (Routedoelen en groepen (n)) */
      .op-logo-toolbar-holder .op-btn--text{padding:0 12px !important;font-size:13px !important;font-weight:600 !important;white-space:nowrap !important;}
      .op-logo-toolbar-holder .op-btn--text > span{display:inline !important;}
      .op-logo-toolbar-holder .op-btn--text strong{font-weight:700 !important;}
      .op-logo-toolbar-holder .dropdown__content{min-width:280px !important;box-shadow:0 6px 20px rgba(0,0,0,.15) !important;z-index:100000 !important;}
      /* Filter panel: natively as wide as the toolbar, which now sits in the sidebar. The toolbar is
         position:static, so the panel hangs off .app-logo; size it to the window instead. */
      .op-logo-toolbar-holder .dropdown__content--full-width{box-sizing:border-box;left:16px !important;width:min(1040px,calc(100vw - 32px)) !important;
        max-width:none !important;max-height:calc(100vh - 120px) !important;}
      .op-stap-selector:has(.dropdown__content--full-width) .op-stap-selector__aside-toggle{display:none !important;}   /* small screens: drawer handle poked through the panel */

      /* On a narrow sidebar, drop the two buttons to their own row between the
         logo and the search bar (keyed off the SIDEBAR width, which the user
         controls via op.stap's splitter, not the viewport). */
      @container (max-width:560px){
        .app-logo{flex-wrap:wrap !important;row-gap:8px !important;}
        .op-logo-toolbar-holder{flex-basis:100% !important;margin-left:0 !important;justify-content:flex-start !important;}
        .op-logo-toolbar-holder .op-stap-selector__toolbar{flex-wrap:nowrap !important;width:auto !important;justify-content:flex-start !important;}
      }
      @container (max-width:350px){                                          /* minimum sidebar (300px): make all three buttons fit */
        .op-logo-toolbar-holder{margin-left:-16px !important;}
        .op-logo-toolbar-holder .op-btn--text{padding:0 8px !important;}
        .op-logo-toolbar-holder .op-btn--text .op-btn-icon{display:none !important;}
      }

      .op-search-bar{padding:8px 16px;border-bottom:1px solid var(--op-stap-color-gray-background,#e6e8ec);background:var(--op-stap-color-gray-lighter,#fafbfc);}
      .op-search-bar .search-box{display:flex !important;width:100% !important;}

      /* --- Content flush: kill the page framing (gap + top margin + card chrome) --- */
      .op-stap-selector{gap:0 !important;}                                   /* was 36px between sidebar and content */
      .op-stap-selector__main{padding:0 !important;margin:0 !important;background:var(--op-stap-color-surface,#fff) !important;}   /* margin:0 kills the ~27px gray strip on the right */
      .op-stap-selector__main-scroll-wrapper{padding:0 !important;margin:0 !important;background:var(--op-stap-color-surface,#fff) !important;}   /* was margin-top:32px */
      .op-stap-selector__main-scroll-wrapper > *{margin:0 !important;border-radius:0 !important;box-shadow:none !important;}
      .breadcrumbs{display:none !important;}                                 /* remove grey duplicate header */

      /* --- Inline toelichting: "Uitleg:" under the number, text under the goal text --- */
      .op-inline-toelichting{display:flex !important;align-items:flex-start;grid-column:1 / -1;padding:2px 16px 12px 0 !important;box-sizing:border-box;}
      .op-inline-toelichting__label{flex:0 0 auto;box-sizing:border-box;font-size:12px;font-weight:600;color:var(--op-stap-color-gray-darker,#5a6472);line-height:1.5;}
      .op-inline-toelichting__body{flex:1 1 auto;min-width:0;}
      .op-inline-toelichting__body .op-toel-gap{display:block;height:.5em;}  /* small space before each bold sub-header */
      .op-inline-toelichting__body ul{margin:.3em 0 !important;padding-left:1.4em !important;}
      .op-inline-toelichting__body li{margin:.1em 0 !important;}

      /* --- Header hierarchy: subject > domain > subdomain > cluster, each visibly lighter ---
         Uses Op.stap's own colour variables, so dark mode follows. Spacing is padding (not margin)
         because the virtualized list measures row heights. */
      .op-stap-selector__main .category__list-item--flat.category__list-item--krc_curriculum_discipline .category__list-title{font-size:22px;}
      .op-stap-selector__main .category__list-item--flat.category__list-item--krc_curriculum_domain{padding-top:16px;}
      .op-stap-selector__main .category__list-item--flat.category__list-item--krc_curriculum_domain .category__list-content{
        background-color:var(--op-stap-color-accent-medium-soft,#d5eef3) !important;box-shadow:inset 6px 0 0 var(--op-stap-color-accent,#5AC3CC);}
      .op-stap-selector__main .category__list-item--flat.category__list-item--krc_curriculum_domain .category__list-title{font-size:18px;}
      .op-stap-selector__main .category__list-item--flat.category__list-item--krc_curriculum_subdomain{padding-top:6px;}
      .op-stap-selector__main .category__list-item--flat.category__list-item--krc_curriculum_subdomain .category__list-content{
        background-color:transparent !important;border-radius:0;box-shadow:inset 0 -2px 0 var(--op-stap-color-accent,#5AC3CC);}
      .op-stap-selector__main .category__list-item--flat.category__list-item--krc_curriculum_subdomain .category__list-title{font-size:15px;}
      .op-stap-selector__main .category__list-item--flat.category__list-item--krc_curriculum_cluster > .category__list-content{
        background-color:var(--op-stap-color-gray-light,#f0f2f5) !important;padding-top:8px;padding-bottom:8px;border-radius:0;}
      .op-stap-selector__main .category__list-item--flat.category__list-item--krc_curriculum_cluster .category__list-title{font-size:13px;font-weight:600;}

      /* --- Collapsible group headers (added toggle for the ones without a native one) --- */
      .category__list-title.op-collapsible{cursor:pointer;user-select:none;display:flex;align-items:center;gap:8px;}
      .category__list-title .op-caret{display:inline-block;width:0;height:0;flex:none;opacity:.5;
        border-left:6px solid currentColor;border-top:5px solid transparent;border-bottom:5px solid transparent;
        transform:rotate(90deg);transition:transform .12s ease;}
      .category__list-title.op-collapsed .op-caret{transform:rotate(0deg);}

      /* --- Export button + progress modal --- */
      .op-logo-toolbar-holder .op-export-btn{color:var(--op-stap-color-highlight,#1f9aa6);}
      .op-logo-toolbar-holder .op-export-btn:hover{background:var(--op-stap-color-accent-pale,#e9f7f8);}
      .op-export-modal{position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;background:rgba(17,24,32,.45);}
      .op-export-card{background:#fff;border-radius:12px;padding:22px 26px;min-width:280px;box-shadow:0 10px 40px rgba(0,0,0,.3);text-align:center;font-family:system-ui,sans-serif;}
      .op-export-title{font-size:14px;font-weight:600;color:#34495e;margin-bottom:12px;}
      .op-export-bar{height:8px;border-radius:6px;background:#e9f7f8;overflow:hidden;}
      .op-export-fill{height:100%;width:0;background:#5AC3CC;transition:width .12s ease;}
      .op-export-pct{margin-top:8px;font-size:12px;color:#66727e;font-variant-numeric:tabular-nums;}
      .op-export-overlay{position:fixed;inset:0;z-index:2147483600;background:#fff;}
      .op-export-frame{position:absolute;inset:0;width:100%;height:100%;border:none;background:#fff;}
      .op-export-close{position:absolute;top:14px;right:14px;z-index:1;width:38px;height:38px;padding:0;border:none;border-radius:50%;background:#fff;color:#34495e;font-size:24px;line-height:1;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.28);display:flex;align-items:center;justify-content:center;}
      .op-export-close:hover{background:#f2f4f7;color:#000;}
    `;
    root.appendChild(st);
  }
})();
