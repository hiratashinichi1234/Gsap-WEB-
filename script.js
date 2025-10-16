document.addEventListener("DOMContentLoaded", () => {
  // ======================
  // タイトル一文字ずつ表示
  // ======================
  const headerTitle = document.querySelector(".header h1");
  const text = headerTitle.textContent;
  headerTitle.textContent = "";

  gsap.set(headerTitle, { opacity: 1 });
  const splitText = text.split("");
  splitText.forEach((char, i) => {
    const span = document.createElement("span");
    span.textContent = char;
    headerTitle.appendChild(span);
  });

  gsap.fromTo(
    ".header h1 span",
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      delay: 0.3,
      stagger: 0.05,
      duration: 0.6,
      ease: "power2.out",
    }
  );

  // ======================
  // カードアニメーション
  // ======================
  gsap.to(".card", {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "back.out(1.7)",
    delay: 1,
  });

  // ======================
  // モーダル機能
  // ======================
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const closeModal = document.getElementById("close-modal");

  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => {
      const bg = card.dataset.bg;
      const title = card.dataset.title;
      const desc = card.dataset.desc;

      modalTitle.textContent = title;
      modalDesc.textContent = desc;

      modal.classList.add("show"); // ← hiddenクラスではなく showを使用

      gsap.set(modal, { display: "flex" });
      gsap.to(modal, { opacity: 1, duration: 0.4, ease: "power2.out" });
      gsap.fromTo(
        ".modal-content",
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
      );

      document.body.style.overflow = "hidden"; // 背景スクロール防止
    });
  });

  closeModal.addEventListener("click", () => {
    gsap.to(".modal-content", {
      scale: 0.8,
      opacity: 0,
      duration: 0.3,
      ease: "power1.in",
    });
    gsap.to(modal, {
      opacity: 0,
      duration: 0.3,
      delay: 0.2,
      ease: "power1.in",
      onComplete: () => {
        gsap.set(modal, { display: "none" });
        document.body.style.overflow = "auto";
      },
    });
  });

  // ======================
  // ダークモード切り替え
  // ======================
  const toggle = document.getElementById("theme-toggle");
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  });
});
