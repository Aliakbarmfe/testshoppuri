(() => {
  const $ = id => document.getElementById(id);
  const input = 'w-full bg-[#061322]/90 border border-sky-400/25 focus:border-[#10b981] text-white text-sm rounded-[10px] px-3.5 py-2.5 outline-none';
  const primary = 'bg-[#10b981] hover:bg-[#059669] text-[#031c18] font-bold rounded-[12px] transition active:scale-95';
  const closeBtn = id => `<button type="button" data-close="${id}" aria-label="بستن" class="absolute top-4 left-4 bg-[#0ea5e9] text-white font-bold w-9 h-9 rounded-[12px]">✕</button>`;
  const modal = (id, inner) => `<div id="${id}" class="fixed inset-0 z-50 bg-black/75 backdrop-blur-[5px] hidden flex items-center justify-center p-4"><div class="surface-panel modal-pop w-full max-w-md rounded-[24px] p-6 relative max-h-[90vh] overflow-y-auto">${closeBtn(id)}${inner}</div></div>`;
  const field = (key, label, rows) => `<label class="block text-xs font-semibold text-sky-100">${label}${rows
    ? `<textarea id="x-${key}" rows="${rows}" class="${input} mt-1.5"></textarea>`
    : `<input id="x-${key}" type="text" class="${input} mt-1.5">`}</label>`;
  const select = (key, label, options) => `<label class="block text-xs font-semibold text-sky-100">${label}<select id="x-${key}" class="${input} mt-1.5">${options.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select></label>`;
  const checkbox = (key, label) => `<label class="flex items-center gap-2 text-xs font-semibold text-sky-100 py-1"><input id="x-${key}" type="checkbox" class="w-4 h-4 accent-[#10b981]"> ${label}</label>`;

  // نام پلتفرم در هدر
  const brandEl = document.querySelector('header span.text-lg');

  // باکس کوچک زیر نام کاربری
  document.querySelector('header').insertAdjacentHTML('afterend', `
    <div id="x-adwrap" class="content-layer max-w-7xl mx-auto w-full px-4 pt-3">
      <div id="x-adbox" class="surface-inset inline-block rounded-[16px] p-3.5 border border-sky-400/20 max-w-[85%]">
        <h2 data-x="boxTitle" class="text-base font-bold text-[#38bdf8]"></h2>
        <p data-x="line1" class="text-[11px] text-[#8fb3c9] mt-1"></p>
        <p data-x="line2" class="text-[11px] text-[#8fb3c9] mt-0.5"></p>
        <button type="button" id="x-more" data-x="viewButton" class="${primary} text-[11px] px-4 py-1.5 mt-2"></button>
      </div>
    </div>`);

  // باکس فوتر، زیر پشتیبانی آنلاین
  const support = $('channel-link-btn').parentElement;
  const column = document.createElement('div');
  column.className = 'space-y-6';
  support.replaceWith(column);
  column.append(support);
  column.insertAdjacentHTML('beforeend', `
    <div id="x-footerbox" class="surface-inset p-5 rounded-[16px] text-center">
<div data-x="footerIcon" class="text-4xl mb-2 animate-pulse" style="filter:drop-shadow(0 0 10px #38bdf8)"></div>
      <h4 data-x="footerTitle" class="font-bold text-[#eefaf8] text-lg"></h4>
      <p data-x="footerText" class="text-xs text-[#8fb3c9] mt-1 mb-4"></p>
      <a data-x="footerButton" data-link target="_blank" rel="noopener" class="block w-full bg-gradient-to-l from-[#0284c7] to-[#10b981] text-white text-base font-bold py-4 rounded-[14px] transition active:scale-95"></a>
    </div>`);

  document.body.insertAdjacentHTML('beforeend',
    modal('x-info', `
      <div class="text-center pt-8">
        <h3 data-x="boxTitle" class="text-2xl font-bold text-[#38bdf8] mb-3"></h3>
        <p data-x="line1" class="text-sm text-sky-100"></p>
        <p data-x="line2" class="text-sm text-sky-100 mt-1"></p>
        <p data-x="details" class="text-sm text-[#8fb3c9] leading-7 mt-4 whitespace-pre-line"></p>
        <a data-x="footerButton" data-link target="_blank" rel="noopener" class="block w-full bg-gradient-to-l from-[#0284c7] to-[#10b981] text-white text-base font-bold py-4 rounded-[14px] mt-5 transition active:scale-95"></a>
      </div>`) +
    modal('x-admin', `
      <h3 class="text-lg font-bold text-[#10b981] mb-4 pr-1">ویرایش اطلاعات</h3>
      <p id="x-msg" role="status" class="text-xs text-[#38bdf8] mb-3"></p>
      <form id="x-login" class="space-y-3">
        <input id="x-pass" type="password" required dir="ltr" placeholder="رمز عبور" class="${input}">
        <button class="${primary} w-full py-2.5 text-sm">ورود</button>
      </form>
      <form id="x-edit" class="space-y-3 hidden">
        <p class="font-bold text-sm text-[#38bdf8]">باکس زیر نام کاربری</p>
        ${field('boxTitle', 'عنوان')}${field('line1', 'خط اول')}${field('line2', 'خط دوم')}${field('details', 'توضیحات اضافی', 7)}${field('viewButton', 'اسم دکمه مشاهده')}
        ${select('adPosition', 'مکان تبلیغ', [['right', 'راست'], ['left', 'چپ'], ['center', 'وسط'], ['full', 'عرض کامل']])}
        <p class="font-bold text-sm text-[#38bdf8] pt-2">هدر سایت</p>
        ${field('headerBrand', 'نام پلتفرم در هدر')}
        <p class="font-bold text-sm text-[#38bdf8] pt-2">باکس پلتفرم جدید</p>
        ${field('footerIcon', 'ایکون (ایموجی)')}${field('footerTitle', 'عنوان')}${field('footerText', 'متن زیر عنوان')}${field('footerButton', 'اسم دکمه ورود')}${field('footerLink', 'لینک دکمه')}
        ${checkbox('footerBoxEnabled', 'نمایش باکس پلتفرم جدید در فوتر')}
        <p class="font-bold text-sm text-[#38bdf8] pt-2">رمز عبور</p>
        ${field('newPassword', 'رمز جدید (خالی = بدون تغییر)')}
        <button class="${primary} w-full py-3 text-sm">ذخیره تغییرات</button>
      </form>`));

  const keys = ['boxTitle', 'line1', 'line2', 'details', 'footerTitle', 'footerText', 'footerLink', 'footerButton', 'viewButton', 'footerIcon', 'headerBrand'];
  let password = '';

  function applyAdPosition(pos) {
    const wrap = $('x-adwrap');
    const box = $('x-adbox');
    if (pos === 'full') {
      wrap.style.display = 'block';
      box.classList.remove('inline-block');
      box.classList.add('block', 'w-full', 'max-w-none', 'text-center');
    } else {
      wrap.style.display = 'flex';
      box.classList.remove('block', 'w-full', 'max-w-none', 'text-center');
      box.classList.add('inline-block');
      wrap.style.justifyContent = pos === 'left' ? 'flex-end' : pos === 'center' ? 'center' : 'flex-start';
    }
  }

  function render(c) {
    document.querySelectorAll('[data-x]').forEach(el => el.textContent = c[el.dataset.x] || '');
    const url = /^https?:\/\//i.test(c.footerLink) ? c.footerLink : 'https://fizon.vercel.app';
    document.querySelectorAll('[data-link]').forEach(a => a.href = url);
    if (brandEl) brandEl.textContent = c.headerBrand || 'پلتفرم مارشال';
    applyAdPosition(c.adPosition || 'right');
    $('x-footerbox').classList.toggle('hidden', c.footerBoxEnabled === false);
  }

  async function api(body) {
    const res = await fetch('/api/seti', body && {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  }

  // تا رسیدن اطلاعات از دیتابیس، متن پیش‌فرض نمایش داده می‌شود
  render({ boxTitle: 'پلتفرم مارشال', line1: 'خرید و فروش واسطه گری و همه چیز', line2: 'مطمئن، سریع و امن',
    footerTitle: 'پلتفرم جدید ما', footerText: 'پلتفرم جدید ما رو تست کنید', footerLink: 'https://fizon.vercel.app',
    footerButton: 'ورود به پلتفرم جدید', viewButton: 'مشاهده', footerIcon: '💎✨',
    headerBrand: 'پلتفرم مارشال', adPosition: 'right', footerBoxEnabled: true });
  api().then(render).catch(() => {});

  $('x-more').onclick = () => $('x-info').classList.remove('hidden');
  document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => $(b.dataset.close).classList.add('hidden'));

  $('x-login').onsubmit = async e => {
    e.preventDefault();
    $('x-msg').textContent = 'در حال بررسی...';
    try {
      const c = await api({ action: 'login', password: $('x-pass').value });
      password = $('x-pass').value;
      keys.forEach(k => $('x-' + k).value = c[k] || '');
      $('x-adPosition').value = c.adPosition || 'right';
      $('x-footerBoxEnabled').checked = c.footerBoxEnabled !== false;
      $('x-login').classList.add('hidden');
      $('x-edit').classList.remove('hidden');
      $('x-msg').textContent = '';
    } catch (err) { $('x-msg').textContent = err.message; }
  };

  $('x-edit').onsubmit = async e => {
    e.preventDefault();
    const data = Object.fromEntries(keys.map(k => [k, $('x-' + k).value]));
    data.adPosition = $('x-adPosition').value;
    data.footerBoxEnabled = $('x-footerBoxEnabled').checked;
    const newPassword = $('x-newPassword').value;
    $('x-msg').textContent = 'در حال ذخیره...';
    try {
      render(await api({ action: 'save', password, data, newPassword }));
      if (newPassword) password = newPassword;
      $('x-newPassword').value = '';
      $('x-msg').textContent = 'ذخیره شد ✓';
    } catch (err) { $('x-msg').textContent = err.message; }
    $('x-msg').scrollIntoView({ block: 'center' });
  };

  // نگه داشتن ۵ ثانیه‌ای دکمه «محصولات»
  const cta = document.querySelector('a.cta');
  let timer, held = false, x = 0, y = 0;
  const cancel = () => clearTimeout(timer);
  cta.style.cssText += ';user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:none';
  cta.draggable = false;
  cta.addEventListener('pointerdown', e => {
    cancel();
    held = false; x = e.clientX; y = e.clientY;
    timer = setTimeout(() => {
      held = true;
      password = '';
      $('x-login').reset();
      $('x-login').classList.remove('hidden');
      $('x-edit').classList.add('hidden');
      $('x-msg').textContent = '';
      $('x-admin').classList.remove('hidden');
    }, 5000);
  });
  cta.addEventListener('pointermove', e => { if (Math.hypot(e.clientX - x, e.clientY - y) > 20) cancel(); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => cta.addEventListener(n, cancel));
  cta.addEventListener('contextmenu', e => e.preventDefault());
  cta.addEventListener('click', e => { if (held) { e.preventDefault(); held = false; } });
})();
