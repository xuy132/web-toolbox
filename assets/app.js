(function (global) {
  const Toast = {
    show(msg, ms = 2200) {
      const el = document.getElementById('toast');
      if (!el) return;
      el.textContent = msg;
      el.hidden = false;
      clearTimeout(Toast._t);
      Toast._t = setTimeout(() => { el.hidden = true; }, ms);
    }
  };

  function formatSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(2) + ' MB';
  }

  function revokeLater(url, delay = 60000) {
    setTimeout(() => { try { URL.revokeObjectURL(url); } catch (_) {} }, delay);
  }

  function setupDropZone(zoneId, inputId, onFiles) {
    const zone = document.getElementById(zoneId);
    const input = document.getElementById(inputId);
    if (!zone || !input) return;
    zone.addEventListener('click', () => input.click());
    zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('dragover'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
    zone.addEventListener('drop', e => {
      e.preventDefault();
      zone.classList.remove('dragover');
      if (e.dataTransfer.files.length) onFiles(e.dataTransfer.files);
    });
    input.addEventListener('change', () => {
      if (input.files.length) onFiles(input.files);
      input.value = '';
    });
  }

  function memoryBarHtml() {
    return `<div class="memory-bar" id="memoryBar"><span class="dot"></span><span>本地内存处理中 · 文件不会上传到服务器</span></div>`;
  }

  global.TB = { Toast, formatSize, revokeLater, setupDropZone, memoryBarHtml };
})(window);
