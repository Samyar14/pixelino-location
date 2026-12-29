// این فایل مستقل از app.js است.
(() => {
  const id = name => document.getElementById(name);
  const canvas = id('qrCanvas');
  const status = id('qrStatus');
  const link = id('qrLink');
  const host = location.hostname;
  const local = location.protocol === 'file:' ||
    /^(localhost\.?|127\..*|0\.0\.0\.0|\[::1\])$/i.test(host);
  const lan = /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host);

  // هر خانه را با تعداد صحیح پیکسل رسم می‌کنیم و چهار خانه حاشیه می‌گذاریم.
  function draw(url) {
    const qr = new window.PixelinoQR(-1, 0); // سطح تصحیح خطای M
    qr.addData(url);
    qr.make();
    const count = qr.getModuleCount();
    const size = Math.ceil(1024 / (count + 8));
    canvas.width = canvas.height = (count + 8) * size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'black';
    for (let y = 0; y < count; y++) {
      for (let x = 0; x < count; x++) {
        if (qr.isDark(y, x)) ctx.fillRect((x+4)*size, (y+4)*size, size, size);
      }
    }
  }

  function update() {
    status.textContent = '';
    canvas.hidden = id('qrActions').hidden = true;
    id('qrMode').textContent = local ? 'تست گوگل‌مپ' : lan ? 'شبکه داخلی' : 'صفحه مسیریاب';
    id('qrHint').textContent = local
      ? 'در حالت محلی، با اسکن کد، مقصد در گوگل‌مپ باز می‌شود. پس از انتشار، کد جدید صفحه انتخاب مسیریاب را باز می‌کند.'
      : lan ? 'برای باز کردن این صفحه، گوشی را به شبکه لپ‌تاپ وصل کنید. این کد برای چاپ عمومی مناسب نیست.'
      : 'برای انتخاب مسیریاب روی گوشی، این کد را با دوربین اسکن کنید.';
    // نشانی صفحه بدون پارامترهای موقت مرورگر
    let url = location.origin + location.pathname;
    if (local) {
      const coords = id('destinationCoords').textContent.trim().replace(/\s/g, '');
      if (!/^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/.test(coords)) {
        link.removeAttribute('href');
        link.textContent = '';
        status.textContent = 'مختصات مقصد آماده نیست. فایل app.js را بررسی کنید.';
        return;
      }
      url = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(coords);
    }
    link.href = link.textContent = url;
    try {
      draw(url);
      id('qrDownload').href = canvas.toDataURL('image/png');
      id('qrDownload').download = local ? 'pixelino-test-map.png' : lan ? 'pixelino-lan.png' : 'pixelino-location.png';
      canvas.hidden = id('qrActions').hidden = false;
    } catch {
      status.textContent = 'ساخت کد ممکن نشد. از لینک زیر استفاده کنید و فایل vendor/qrcode.js را بررسی کنید.';
    }
  }

  id('qrCopy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(link.href);
      status.textContent = 'لینک کپی شد.';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(link);
      status.textContent = 'لینک را انتخاب و دستی کپی کنید.';
    }
  });
  new MutationObserver(update).observe(id('destinationCoords'), {childList:true, characterData:true, subtree:true});
  update();
})();
