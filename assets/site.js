(() => {
  "use strict";
  const menu = document.querySelector(".b-menu");
  const nav = document.getElementById("brand-nav");
  const closeMenu = () => { nav.classList.remove("is-open"); menu.setAttribute("aria-expanded", "false"); };
  menu.addEventListener("click", () => {
    const expanded = menu.getAttribute("aria-expanded") !== "true";
    nav.classList.toggle("is-open", expanded);
    menu.setAttribute("aria-expanded", String(expanded));
  });
  nav.addEventListener("click", event => { if (event.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && nav.classList.contains("is-open")) { closeMenu(); menu.focus(); } });
  document.addEventListener("click", event => { if (!event.target.closest(".b-header")) closeMenu(); });
  const filters = document.querySelectorAll("[data-home-filter]");
  const cases = document.querySelectorAll(".b-case");
  filters.forEach(button => button.addEventListener("click", () => {
    let count = 0;
    cases.forEach(card => { card.hidden = button.dataset.homeFilter !== "all" && card.dataset.category !== button.dataset.homeFilter; if (!card.hidden) count++; });
    filters.forEach(filter => filter.setAttribute("aria-pressed", String(filter === button)));
    document.querySelector(".b-filter-status").textContent = `显示 ${count} 个精选案例`;
  }));
  document.querySelectorAll("[data-interest]").forEach(link => link.addEventListener("click", () => { document.getElementById("project-service").value = link.dataset.interest; }));
  const form = document.getElementById("project-form");
  const formStatus = document.getElementById("form-status");
  const brief = () => {
    const values = new FormData(form);
    return `你好 Kris，\n\n我想聊聊项目合作。\n\n称呼 / 公司：${String(values.get("name") || "暂未填写").trim()}\n合作方向：${values.get("service")}\n期望启动时间：${String(values.get("time") || "待沟通").trim()}\n\n项目背景与需求：\n${String(values.get("brief") || "").trim()}\n\n期待与你沟通。`;
  };
  const copy = async (text, status, success) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(text);
      status.textContent = success;
    } catch {
      status.textContent = "自动复制暂不可用，请选择下方文字手动复制。";
      const area = document.createElement("textarea");
      area.value = text; area.readOnly = true; area.setAttribute("aria-label", "需要手动复制的内容");
      area.style.cssText = "display:block;width:100%;min-height:90px;margin-top:10px;padding:10px;color:#202920;background:#f5f3ec;border:1px solid #85947b;font:inherit";
      status.appendChild(area); area.focus(); area.select();
    }
  };
  document.getElementById("copy-wechat").addEventListener("click", () => copy("kristy110yuanyuan", document.getElementById("copy-status"), "微信号已复制，可以在微信中添加联系。"));
  document.getElementById("copy-brief").addEventListener("click", () => {
    if (!form.reportValidity()) return;
    if (!document.getElementById("project-brief").value.trim()) { formStatus.textContent = "请先填写项目背景与需求。"; return; }
    copy(brief(), formStatus, "项目需求已复制，可通过微信或邮件发送给我。页面尚未发送消息。");
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!document.getElementById("project-brief").value.trim()) { formStatus.textContent = "请先填写项目背景与需求。"; return; }
    const service = document.getElementById("project-service").value;
    const url = `mailto:554332044kris@gmail.com?subject=${encodeURIComponent(`项目合作咨询｜${service}`)}&body=${encodeURIComponent(brief())}`;
    formStatus.textContent = "请在打开的邮件应用中确认并发送。若未打开，请点击“复制需求”，通过微信或邮箱发送。";
    window.location.href = url;
  });
  document.getElementById("copyright-year").textContent = String(new Date().getFullYear());
})();
