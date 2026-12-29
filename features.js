// امکانات نسخهٔ ۱.۱ مستقل از app.js و qr.js
(() => {
  const id = name => document.getElementById(name);
  // هنگام آزمایش محلی هم لینک عمومی را بفرست، نه نشانی لپ‌تاپ.
  const publicUrl = 'https://samyar14.github.io/pixelino-location/';
  const waze = id('waze');
  const panel = id('wazePanel');

  function setPanel(open) {
    panel.hidden = !open;
    waze.setAttribute('aria-expanded', String(open));
    if (!open) return;
    const coords = id('destinationCoords').textContent.replace(/\s/g, '');
    const valid = /^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/.test(coords);
    const query = '?ll=' + encodeURIComponent(coords) + '&navigate=yes';
    id('openApp').hidden = id('openWeb').hidden = !valid;
    if (valid) {
      id('openApp').href = 'waze://' + query;
      id('openWeb').href = 'https://waze.com/ul' + query;
    }
    panel.scrollIntoView({block:'nearest'});
  }

  // قبل از اجرای رویداد قبلی ویز، گزینه‌های کاربر را نمایش بده.
  waze.addEventListener('click', event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    setPanel(panel.hidden);
  }, true);

  function closePanel() {
    setPanel(false);
    waze.focus();
  }
  id('hideWaze').addEventListener('click', closePanel);
  panel.addEventListener('keydown', e => {
    if (e.key === 'Escape') closePanel();
  });
  panel.querySelectorAll('[data-map]').forEach(button => {
    button.addEventListener('click', () => {
      const target = id(button.dataset.map);
      setPanel(false);
      target.focus();
      target.click();
    });
  });

  // لغو اشتراک‌گذاری نباید محتویات کلیپ‌بورد را عوض کند.
  id('sharePage').addEventListener('click', async () => {
    const status = id('shareStatus');
    status.textContent = '';
    id('manualShare').hidden = true;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: document.title, url: publicUrl });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(publicUrl);
      status.textContent = 'لینک صفحه کپی شد. آن را در پیام خود جای‌گذاری کنید.';
    } catch {
      id('manualShare').hidden = false;
      const field = id('shareUrl');
      field.value = publicUrl;
      field.focus();
      field.select();
    }
  });
})();
