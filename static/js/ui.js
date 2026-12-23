(function () {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = document.querySelectorAll("details.faq-item");
  if (!items.length || prefersReduced) return;

  items.forEach((details) => {
    const summary = details.querySelector("summary");
    const content = details.querySelector(".faq-answer");
    if (!summary || !content) return;

    let animation = null;
    let isClosing = false;
    let isExpanding = false;

    summary.addEventListener("click", (e) => {
      e.preventDefault();
      details.style.overflow = "hidden";

      if (isClosing || !details.open) {
        open();
      } else if (isExpanding || details.open) {
        shrink();
      }
    });

    function shrink() {
      isClosing = true;
      const startHeight = `${details.offsetHeight}px`;
      const endHeight = `${summary.offsetHeight}px`;

      if (animation) animation.cancel();
      animation = details.animate(
        { height: [startHeight, endHeight] },
        { duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );

      animation.onfinish = () => onAnimationFinish(false);
      animation.oncancel = () => { isClosing = false; };
    }

    function open() {
      details.style.height = `${details.offsetHeight}px`;
      details.open = true;
      window.requestAnimationFrame(() => expand());
    }

    function expand() {
      isExpanding = true;
      const startHeight = `${details.offsetHeight}px`;
      const endHeight = `${summary.offsetHeight + content.offsetHeight}px`;

      if (animation) animation.cancel();
      animation = details.animate(
        { height: [startHeight, endHeight] },
        { duration: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );

      animation.onfinish = () => onAnimationFinish(true);
      animation.oncancel = () => { isExpanding = false; };
    }

    function onAnimationFinish(openState) {
      details.open = openState;
      animation = null;
      isClosing = false;
      isExpanding = false;
      details.style.height = "";
      details.style.overflow = "";
    }
  });
})();

/* PCに送るボタン（スマホ幅のみ表示。外部スクリプト不使用） */
(function () {
  const btn = document.getElementById("send-to-pc");
  if (!btn) return;

  const SHARE_URL = "https://iwabuchi404.github.io/koe-note-lp/?utm_source=send_to_pc";
  const label = btn.querySelector(".send-pc-label");
  const originalLabel = label ? label.textContent : "";

  function showCopied() {
    if (!label) return;
    label.textContent = "コピーしました";
    btn.classList.add("copied");
    window.setTimeout(() => {
      label.textContent = originalLabel;
      btn.classList.remove("copied");
    }, 2000);
  }

  function legacyCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (e) {
      copied = false;
    }
    document.body.removeChild(ta);
    return copied;
  }

  btn.addEventListener("click", async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url: SHARE_URL });
      } catch (e) {
        // ユーザーが共有をキャンセルした場合は何もしない
      }
      return;
    }
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(SHARE_URL);
        showCopied();
        return;
      } catch (e) {
        // fall through
      }
    }
    if (legacyCopy(SHARE_URL)) {
      showCopied();
    }
  });
})();
