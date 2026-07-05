"use strict";

// MOBILE NAVIGATION
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-navigation");
const navigationLinks = navigation
  ? Array.from(navigation.querySelectorAll("a"))
  : [];

function setNavigationOpen(isOpen, returnFocus) {
  if (!menuToggle || !navigation) {
    return;
  }

  navigation.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );

  if (!isOpen && returnFocus) {
    menuToggle.focus();
  }
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", function () {
    const menuIsOpen = !navigation.classList.contains("is-open");

    setNavigationOpen(menuIsOpen, false);
  });

  navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setNavigationOpen(false, false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && navigation.classList.contains("is-open")) {
      setNavigationOpen(false, true);
    }
  });
}

// MENU CATEGORY BUTTONS
const tabButtons = document.querySelectorAll("[data-menu-tab]");
const tabButtonList = Array.from(tabButtons);
const tabPanels = document.querySelectorAll("[data-menu-panel]");

function selectMenuTab(button) {
  const selectedCategory = button.dataset.menuTab;

  tabButtons.forEach(function (tabButton) {
    const isSelected = tabButton === button;

    tabButton.classList.toggle("is-active", isSelected);
    tabButton.setAttribute("aria-selected", String(isSelected));
    tabButton.setAttribute("tabindex", isSelected ? "0" : "-1");
  });

  tabPanels.forEach(function (panel) {
    const isSelected = panel.dataset.menuPanel === selectedCategory;

    panel.classList.toggle("is-active", isSelected);
    panel.hidden = !isSelected;
  });
}

tabButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    selectMenuTab(button);
  });

  button.addEventListener("keydown", function (event) {
    const currentIndex = tabButtonList.indexOf(button);
    const isNextKey = event.key === "ArrowRight" || event.key === "ArrowDown";
    const isPreviousKey = event.key === "ArrowLeft" || event.key === "ArrowUp";

    if (!isNextKey && !isPreviousKey) {
      return;
    }

    event.preventDefault();

    const nextIndex = isNextKey
      ? (currentIndex + 1) % tabButtonList.length
      : (currentIndex - 1 + tabButtonList.length) % tabButtonList.length;
    const nextButton = tabButtonList[nextIndex];

    selectMenuTab(nextButton);
    nextButton.focus();
  });
});

const activeTab = document.querySelector("[data-menu-tab].is-active");

if (activeTab) {
  // Drink panels stay visible in HTML; JavaScript turns them into tabs here.
  selectMenuTab(activeTab);
}

// CURRENT YEAR
const currentYear = document.querySelector("#current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}
