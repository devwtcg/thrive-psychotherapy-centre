(() => {
  const root = document.documentElement;
  if (root.dataset.thriveHomeInitialized === "true") return;
  root.dataset.thriveHomeInitialized = "true";

  const header = document.querySelector("[data-site-header]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const primaryNav = document.querySelector("[data-primary-nav]");
  const bookingDialog = document.querySelector("[data-booking-dialog]");
  const bookingOpeners = document.querySelectorAll("[data-booking-open]");
  const bookingClosers = document.querySelectorAll("[data-booking-close]");
  const revealItems = document.querySelectorAll("[data-reveal]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const closeMenu = () => {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
    document.body.classList.remove("is-menu-open");
  };

  const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  menuToggle?.addEventListener("click", () => {
    const willOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(willOpen));
    primaryNav?.classList.toggle("is-open", willOpen);
    document.body.classList.toggle("is-menu-open", willOpen);
  });

  primaryNav?.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMenu();
  });

  bookingOpeners.forEach((opener) => {
    opener.addEventListener("click", (event) => {
      event.preventDefault();
      closeMenu();
      if (bookingDialog instanceof HTMLDialogElement && !bookingDialog.open) {
        bookingDialog.showModal();
      }
    });
  });

  bookingClosers.forEach((closer) => {
    closer.addEventListener("click", () => {
      if (bookingDialog instanceof HTMLDialogElement) bookingDialog.close();
    });
  });

  bookingDialog?.addEventListener("click", (event) => {
    if (event.target === bookingDialog && bookingDialog instanceof HTMLDialogElement) {
      bookingDialog.close();
    }
  });

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }
})();
