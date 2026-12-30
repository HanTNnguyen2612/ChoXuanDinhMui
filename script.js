/* =====================================================================
   PHIÊN CHỢ XUÂN 0 ĐỒNG – XUÂN ĐINH MÙI 2027 (LẦN 2)
   Vanilla JavaScript tương tác: Navbar ScrollSpy, Mobile Menu,
   Count-up animation, Tabs, Budget Filter + Modal, Copy Toast.
   ===================================================================== */

(function () {
  "use strict";

  /* -------------------------------------------------------------------
     1. DỮ LIỆU DỰ TRÙ KINH PHÍ (Đúng theo Kế hoạch 11/KHLT/ĐQYT–NVTK)
     ------------------------------------------------------------------- */
  const TOTAL_BUDGET = 394500000;

  const budgetItems = [
    {
      id: 1,
      category: "qua",
      categoryLabel: "Quà & Lì xì",
      title: "Nhu yếu phẩm, quà Tết",
      unit: "300 suất × 500.000đ",
      amount: 150000000,
      note: "Trao tặng 300 bệnh nhân nghèo, ưu tiên bệnh nặng, trẻ em, người già, đồng bào thiểu số."
    },
    {
      id: 2,
      category: "gian-hang",
      categoryLabel: "Gian hàng & Văn hóa",
      title: "Gian hàng FM Style tài trợ (áo quần hoặc túi quà tặng)",
      unit: "1 gói (quy đổi)",
      amount: 100000000,
      note: "Quần áo mới phát miễn phí không cần tem phiếu hoặc trao theo suất trên sân khấu."
    },
    {
      id: 3,
      category: "qua",
      categoryLabel: "Quà & Lì xì",
      title: "Bì lì xì",
      unit: "100 bì × 1.000.000đ",
      amount: 100000000,
      note: "Dự kiến phối hợp cùng Nhóm từ thiện Nhớ Về Tam Kỳ (Tam Ky Project) trao bệnh nhân đặc biệt khó khăn."
    },
    {
      id: 4,
      category: "gian-hang",
      categoryLabel: "Gian hàng & Văn hóa",
      title: "Ẩm thực dân gian, đồ gia dụng, áo quần (Phục vụ không cần phiếu)",
      unit: "5 gian × 3.000.000đ",
      amount: 15000000,
      note: "Phục vụ miễn phí cho khoảng 500 – 700 lượt thân nhân và người bệnh tham gia phiên chợ."
    },
    {
      id: 5,
      category: "gian-hang",
      categoryLabel: "Gian hàng & Văn hóa",
      title: "Gian Thư pháp – Ông đồ",
      unit: "2 gói × 5.000.000đ",
      amount: 10000000,
      note: "Cho chữ, viết câu đối đỏ và vẽ tranh chúc Tết gửi tặng bệnh nhân và gia đình."
    },
    {
      id: 6,
      category: "hau-can",
      categoryLabel: "Hậu cần & Tổ chức",
      title: "Trang thiết bị âm thanh, ánh sáng",
      unit: "1 gói",
      amount: 5000000,
      note: "Phục vụ lễ khai mạc, trao lì xì và giao lưu văn nghệ Xuân."
    },
    {
      id: 7,
      category: "hau-can",
      categoryLabel: "Hậu cần & Tổ chức",
      title: "Nhà bạt, sân khấu",
      unit: "1 gói",
      amount: 7000000,
      note: "Dựng rạp che nắng mưa và sân khấu chính tại Sảnh Khu nhà 7 tầng, BVĐK Quảng Nam."
    },
    {
      id: 8,
      category: "hau-can",
      categoryLabel: "Hậu cần & Tổ chức",
      title: "Chi phí truyền thông",
      unit: "1 gói",
      amount: 5000000,
      note: "In ấn, trang trí gian hàng, sân khấu và nhân công tháo ráp sự kiện."
    },
    {
      id: 9,
      category: "hau-can",
      categoryLabel: "Hậu cần & Tổ chức",
      title: "Phông sân khấu",
      unit: "1 cái",
      amount: 500000,
      note: "Phông nền sân khấu chính của chương trình Phiên chợ Xuân 0 đồng Xuân Đinh Mùi 2027."
    },
    {
      id: 10,
      category: "gian-hang",
      categoryLabel: "Gian hàng & Văn hóa",
      title: "Hoạt náo, bong bóng tạo hình tặng trẻ em, trang trí không gian",
      unit: "1 gói",
      amount: 1000000,
      note: "Trang trí hội chợ, hoạt náo và phát bong bóng tạo hình miễn phí cho bệnh nhi."
    },
    {
      id: 11,
      category: "hau-can",
      categoryLabel: "Hậu cần & Tổ chức",
      title: "Chi phí phát sinh",
      unit: "Dự phòng",
      amount: 1000000,
      note: "Dự phòng cho các nhu cầu phát sinh thực tế trong ngày tổ chức sự kiện."
    }
  ];

  const filterNames = {
    all: "tất cả hạng mục",
    qua: "Quà & Lì xì",
    "gian-hang": "Gian hàng & Văn hóa",
    "hau-can": "Hậu cần & Tổ chức"
  };

  function formatVND(num) {
    return num.toLocaleString("vi-VN") + "đ";
  }

  /* -------------------------------------------------------------------
     2. NAVBAR: Dính trên cùng, ScrollSpy & Mobile Hamburger Menu
     ------------------------------------------------------------------- */
  const header = document.querySelector(".site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function closeMobileMenu() {
    mainNav.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Mở menu điều hướng");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) closeMobileMenu();
    });
  });

  function updateHeaderAndScrollSpy() {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 12);

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      scrollProgress.style.width = pct.toFixed(1) + "%";
    }

    const offset = scrollY + 130;
    let activeId = "";
    sections.forEach((sec) => {
      if (offset >= sec.offsetTop) {
        activeId = "#" + sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === activeId);
    });
  }

  window.addEventListener("scroll", updateHeaderAndScrollSpy, { passive: true });
  updateHeaderAndScrollSpy();

  /* -------------------------------------------------------------------
     2b. HIỆU ỨNG CÁNH HOA MAI RƠI NHẸ TRONG HERO (Vừa phải, tinh tế)
     ------------------------------------------------------------------- */
  const petalsContainer = document.getElementById("hero-petals");
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (petalsContainer && !prefersReducedMotion) {
    const petalCount = 12;
    for (let i = 0; i < petalCount; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = (Math.random() * 96 + 2).toFixed(1) + "%";
      petal.style.setProperty("--size", (Math.random() * 6 + 7).toFixed(1) + "px");
      petal.style.setProperty("--dur", (Math.random() * 6 + 9).toFixed(1) + "s");
      petal.style.setProperty("--delay", (Math.random() * 8).toFixed(1) + "s");
      petal.style.setProperty("--drift", (Math.random() * 90 - 45).toFixed(0) + "px");
      petalsContainer.appendChild(petal);
    }
  }

  /* -------------------------------------------------------------------
     3. REVEAL ANIMATION & COUNT-UP IMPACT COUNTERS
     ------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll(".reveal");
  const impactNumbers = document.querySelectorAll(".impact-number");

  function animateCounter(el) {
    if (el.dataset.animated === "true") return;
    el.dataset.animated = "true";

    const target = Number(el.dataset.count || 0);
    const finalRange = el.dataset.range;
    const suffix = el.dataset.suffix || "";
    const duration = 1100;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      if (progress < 1) {
        el.textContent = current.toLocaleString("vi-VN") + suffix;
        requestAnimationFrame(step);
      } else {
        el.textContent = finalRange ? finalRange : target.toLocaleString("vi-VN") + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((item) => revealObserver.observe(item));

    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    impactNumbers.forEach((num) => counterObserver.observe(num));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    impactNumbers.forEach(animateCounter);
  }

  /* -------------------------------------------------------------------
     4. TABS (Không gian Phiên chợ & Hoạt động + Lịch trình)
     ------------------------------------------------------------------- */
  function setupTabs(btnSelector, panelSelector, dataAttr) {
    const buttons = document.querySelectorAll(btnSelector);
    const panels = document.querySelectorAll(panelSelector);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset[dataAttr];

        buttons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });

        panels.forEach((panel) => {
          const match = panel.id === "panel-" + target;
          panel.classList.toggle("active", match);
          panel.hidden = !match;
        });
      });
    });
  }

  setupTabs(".tab-btn", ".tab-panel", "tab");
  setupTabs(".toggle-btn", ".schedule-panel", "schedule");

  /* -------------------------------------------------------------------
     5. BẢNG DỰ TRÙ KINH PHÍ (Filter + Progress Bar + Modal chi tiết)
     ------------------------------------------------------------------- */
  const tbody = document.getElementById("budget-tbody");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const tfootScope = document.getElementById("tfoot-scope");
  const tfootTotal = document.getElementById("tfoot-total");
  const filterSummary = document.getElementById("budget-filter-summary");

  function renderBudgetTable(filter) {
    const filtered = filter === "all"
      ? budgetItems
      : budgetItems.filter((item) => item.category === filter);

    const subtotal = filtered.reduce((sum, item) => sum + item.amount, 0);
    const subtotalPct = ((subtotal / TOTAL_BUDGET) * 100).toFixed(1).replace(".", ",");

    tbody.innerHTML = filtered
      .map((item) => {
        const pct = (item.amount / TOTAL_BUDGET) * 100;
        const pctLabel = pct < 1 ? pct.toFixed(1).replace(".", ",") : Math.round(pct);
        return `
          <tr tabindex="0" data-id="${item.id}" aria-label="Xem chi tiết hạng mục ${item.title}">
            <td class="col-idx">${item.id}</td>
            <td>
              <span class="item-title">${item.title}</span>
              <span class="item-note">${item.categoryLabel} • Bấm để xem chi tiết →</span>
            </td>
            <td class="col-unit">${item.unit}</td>
            <td class="col-ratio">
              <div class="ratio-wrap">
                <div class="ratio-track" aria-hidden="true">
                  <div class="ratio-fill" style="width: ${Math.max(pct, 1.5)}%"></div>
                </div>
                <span class="ratio-pct">${pctLabel}%</span>
              </div>
            </td>
            <td class="col-amount">${formatVND(item.amount)}</td>
          </tr>
        `;
      })
      .join("");

    tfootScope.textContent = filterNames[filter] || "tất cả hạng mục";
    tfootTotal.textContent = formatVND(subtotal);
    filterSummary.textContent = `Đang hiển thị ${filtered.length}/${budgetItems.length} hạng mục (${subtotalPct}% tổng dự trù)`;

    // Gắn sự kiện mở modal chi tiết khi click hoặc nhấn Enter
    tbody.querySelectorAll("tr").forEach((row) => {
      const openItem = () => {
        const id = Number(row.dataset.id);
        const item = budgetItems.find((i) => i.id === id);
        if (item) openBudgetModal(item);
      };
      row.addEventListener("click", openItem);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openItem();
        }
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderBudgetTable(btn.dataset.filter);
    });
  });

  renderBudgetTable("all");

  /* -------------------------------------------------------------------
     6. MODAL (Chi tiết hạng mục tài trợ & Hướng dẫn đăng ký TNV)
     ------------------------------------------------------------------- */
  const modal = document.getElementById("app-modal");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close");
  const volunteerBtn = document.getElementById("open-volunteer-modal");

  function openModal(html) {
    modalBody.innerHTML = html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function openBudgetModal(item) {
    const pct = ((item.amount / TOTAL_BUDGET) * 100).toFixed(1).replace(".", ",");
    const transferContent = `Ung ho benh nhan ngheo BV Quang Nam`;
    openModal(`
      <span class="modal-kicker">Hạng mục #${item.id} • ${item.categoryLabel}</span>
      <h3 id="modal-title">${item.title}</h3>
      <div class="modal-amount">${formatVND(item.amount)}</div>
      <div class="modal-meta">
        <div><strong>Đơn vị / số lượng:</strong> ${item.unit}</div>
        <div><strong>Tỷ trọng trong tổng dự trù:</strong> ${pct}%</div>
        <div><strong>Ghi chú:</strong> ${item.note}</div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="modal-copy-stk">Sao chép STK MB Bank: 4392</button>
        <a href="#ung-ho" class="btn btn-secondary" id="modal-goto-donate">Đến khu vực ủng hộ</a>
      </div>
    `);

    document.getElementById("modal-copy-stk").addEventListener("click", () => {
      copyText("4392", "Số tài khoản MB Bank");
      copyTextSilently(transferContent);
    });
    document.getElementById("modal-goto-donate").addEventListener("click", closeModal);
  }

  volunteerBtn.addEventListener("click", () => {
    openModal(`
      <span class="modal-kicker">Đăng ký tham gia</span>
      <h3 id="modal-title">Hướng Dẫn Đăng Ký Tình Nguyện Viên &amp; Gian Hàng</h3>
      <div class="modal-meta">
        <div><strong>Bước 1:</strong> Gọi trực tiếp phụ trách đăng ký <strong>Mỹ Dung: 0366 536 012</strong> hoặc Ban Tổ chức <strong>0906 424 589</strong> (Gọi điện &amp; Zalo).</div>
        <div><strong>Bước 2:</strong> Trao đổi hình thức tham gia (hỗ trợ hậu cần, phục vụ gian hàng ẩm thực, đóng góp hiện vật hoặc mở gian hàng 0 đồng).</div>
        <div><strong>Bước 3:</strong> Theo dõi sơ đồ bố trí gian hàng và lịch họp Ban Tổ chức ngày <strong>09/01/2027</strong> trên trang Facebook chính thức CLB Đất Quảng Yêu Thương.</div>
        <div><strong>Thời gian tập trung ngày sự kiện:</strong> Từ 07h00 ngày Chủ nhật, 24/01/2027 tại Sảnh Khu nhà 7 tầng, Bệnh viện Đa khoa Quảng Nam.</div>
      </div>
      <div class="modal-actions">
        <a href="tel:0366536012" class="btn btn-primary">Gọi Mỹ Dung (0366 536 012)</a>
        <a href="https://www.facebook.com/datquangyeuthuong.org/" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Mở trang Facebook CLB</a>
      </div>
    `);
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  /* -------------------------------------------------------------------
     7. COPY TO CLIPBOARD + TOAST THÔNG BÁO
     ------------------------------------------------------------------- */
  const toastContainer = document.getElementById("toast-container");

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("out");
      setTimeout(() => toast.remove(), 260);
    }, 2600);
  }

  function copyTextSilently(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => {});
    }
    return Promise.resolve();
  }

  function copyText(text, label) {
    const fallbackCopy = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(`Đã sao chép ${label}: "${text}"`);
      } catch {
        showToast(`Vui lòng sao chép thủ công: ${text}`);
      }
      ta.remove();
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(`Đã sao chép ${label}: "${text}"`))
        .catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  document.querySelectorAll(".btn-copy").forEach((btn) => {
    const labelSpan = btn.querySelector("span");
    const originalText = labelSpan ? labelSpan.textContent : "";

    btn.addEventListener("click", () => {
      copyText(btn.dataset.copy, btn.dataset.label || "nội dung");
      btn.classList.add("copied");
      if (labelSpan) labelSpan.textContent = "Đã sao chép ✓";

      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => {
        btn.classList.remove("copied");
        if (labelSpan) labelSpan.textContent = originalText;
      }, 1800);
    });
  });
})();
