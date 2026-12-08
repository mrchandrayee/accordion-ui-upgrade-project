function setupBasicAccordion() {
  document.querySelectorAll("#basic-accordion .basic-item").forEach(item => {
    const trigger = item.querySelector(".basic-trigger");
    const panel = item.querySelector(".basic-panel");
    const icon = trigger.querySelector("i");

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
      panel.setAttribute("aria-hidden", String(!isOpen));
      icon.classList.toggle("fa-plus", !isOpen);
      icon.classList.toggle("fa-minus", isOpen);
    });
  });
}

function setupPremiumAccordion() {
  document.querySelectorAll("#premium-accordion .premium-item").forEach(item => {
    const trigger = item.querySelector(".premium-trigger");
    const panel = item.querySelector(".premium-body");
    const icon = item.querySelector(".premium-toggle i");

    trigger.addEventListener("click", () => {
      item.classList.toggle("active");
      const isActive = item.classList.contains("active");
      trigger.setAttribute("aria-expanded", String(isActive));
      panel.setAttribute("aria-hidden", String(!isActive));
      icon.className = isActive ? "fa-solid fa-minus" : "fa-solid fa-plus";
    });
  });
}

setupBasicAccordion();
setupPremiumAccordion();
