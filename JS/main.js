// ========================================
// COMMON HEADER
// ========================================

async function loadHeader() {
  const container = document.getElementById("header-container");

  if (!container) return;

  try {
    const response = await fetch("./components/header.html");

    if (!response.ok) {
      throw new Error("ヘッダーを読み込めませんでした");
    }

    const html = await response.text();

    container.innerHTML = html;

    // ヘッダー読み込み後にメニューを設定
    setupHamburgerMenu();
  } catch (error) {
    console.error("Header Error:", error);
  }
}

// ========================================
// HAMBURGER MENU
// ========================================

function setupHamburgerMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const header = document.querySelector(".header");
  const navLinks = document.querySelectorAll(".nav a");

  if (!menuToggle || !header) return;

  // メニュー開閉
  menuToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "メニューを閉じる" : "メニューを開く",
    );
  });

  // リンクを押したら閉じる
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      header.classList.remove("is-open");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "メニューを開く");
    });
  });
}

// ========================================
// INITIALIZE
// ========================================

document.addEventListener("DOMContentLoaded", loadHeader);
