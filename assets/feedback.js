(() => {
  const ENDPOINT = ""; // 填入 Formspree / Web3Forms / 自建 Worker URL；留空则仅本地暂存并提示复制

  function mountFeedback() {
    if (document.getElementById("wt-feedback")) return;
    const host = document.querySelector("main .container, .container") || document.body;
    const sec = document.createElement("section");
    sec.id = "wt-feedback";
    sec.className = "card";
    sec.style.marginTop = "1.5rem";
    sec.innerHTML = `
      <h2 style="font-size:1.05rem;margin-bottom:.35rem;">问题反馈 / 留言（免登录）</h2>
      <p class="muted" style="margin-bottom:.9rem;">发现某个工具报错、打不开或缺功能，直接提交即可；联系方式选填，方便回信。</p>
      <form id="wt-fb-form" class="grid" style="gap:.75rem;">
        <div class="controls" style="margin-bottom:0;">
          <div class="control-group">
            <label for="wt-fb-page">当前页面</label>
            <input id="wt-fb-page" name="page" type="text" readonly />
          </div>
          <div class="control-group">
            <label for="wt-fb-contact">联系方式（选填：邮箱 / TG / 微信）</label>
            <input id="wt-fb-contact" name="contact" type="text" placeholder="可不填" />
          </div>
        </div>
        <div class="control-group">
          <label for="wt-fb-msg">问题描述</label>
          <textarea id="wt-fb-msg" name="message" rows="3" required placeholder="例如：PDF 加水印选中文时报错，或某浏览器无法导出..."></textarea>
        </div>
        <div class="actions" style="margin-top:0;align-items:center;">
          <button type="submit" class="btn btn-primary" id="wt-fb-submit">提交反馈</button>
          <span id="wt-fb-status" class="muted"></span>
        </div>
      </form>
    `;
    host.appendChild(sec);

    const pageInput = sec.querySelector("#wt-fb-page");
    const form = sec.querySelector("#wt-fb-form");
    const status = sec.querySelector("#wt-fb-status");
    const btn = sec.querySelector("#wt-fb-submit");
    pageInput.value = location.pathname + location.search;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const payload = {
        page: pageInput.value,
        contact: sec.querySelector("#wt-fb-contact").value.trim(),
        message: sec.querySelector("#wt-fb-msg").value.trim(),
        ua: navigator.userAgent,
        time: new Date().toISOString(),
      };
      if (!payload.message) return;

      // 本地留底，防网络失败丢内容
      try {
        const key = "wt_feedback_drafts";
        const list = JSON.parse(localStorage.getItem(key) || "[]");
        list.unshift(payload);
        localStorage.setItem(key, JSON.stringify(list.slice(0, 20)));
      } catch (_) {}

      if (!ENDPOINT) {
        status.textContent = "未配置收信接口，已暂存本地；建议在 GitHub Issues 贴出。";
        return;
      }

      btn.disabled = true;
      status.textContent = "正在发送...";
      try {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.reset();
        pageInput.value = location.pathname + location.search;
        status.textContent = "已收到，感谢反馈！";
      } catch (err) {
        status.textContent = "发送失败（" + err.message + "），内容已暂存浏览器本地。";
      } finally {
        btn.disabled = false;
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountFeedback);
  } else {
    mountFeedback();
  }
})();