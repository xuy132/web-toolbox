(function () {
  const header = document.getElementById('app-header');
  const footer = document.getElementById('app-footer');
  if (!header) return;

  const path = location.pathname;
  const navItems = [
    { href: '/', label: '首页' },
    { href: '/audio/extract-mp3.html', label: '音视频' },
    { href: '/image/compress.html', label: '图片' },
    { href: '/pdf/merge-reorder.html', label: 'PDF' },
    { href: '/text/json-clean.html', label: '文本' },
    { href: '/calc/media-storage.html', label: '计算' },
    { href: '/extensions.html', label: '扩展' }
  ];

  header.innerHTML = `
    <header class="site-header">
      <div class="header-inner">
        <a class="logo" href="/">🧰 Web Toolbox</a>
        <nav class="nav">
          ${navItems.map(n => `<a href="${n.href}" class="${path.includes(n.href.replace('.html','').replace(/^\//,'')) || (n.href==='/' && path==='/' || path.endsWith('index.html')) ? 'active' : ''}">${n.label}</a>`).join('')}
        </nav>
      </div>
    </header>
  `;

  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div>
          <a href="/">首页</a>
          <a href="/guide.html">使用指南</a>
          <a href="/privacy.html">隐私政策</a>
          <a href="/terms.html">服务条款</a>
          <a href="/changelog.html">更新日志</a>
          <a href="/extensions.html">扩展工具</a>
        </div>
        <p style="margin-top:.6rem;">© ${new Date().getFullYear()} Web Toolbox · 免登录 · 免费在线 · 请勿用于侵权用途</p>
      </footer>
<script src="/assets/feedback.js" defer></script>
    `;
  }
})();
if (!document.querySelector('script[src="/assets/feedback.js"]')) {
  const s = document.createElement("script");
  s.src = "/assets/feedback.js";
  s.defer = true;
  document.body.appendChild(s);
}
