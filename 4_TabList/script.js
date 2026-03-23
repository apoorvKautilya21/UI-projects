const TABS_DATA = [
  {
    title: "Tab 1",
    heading: "Title 1",
    content: "Content for Tab 1",
  },
  {
    title: "Tab 2",
    heading: "Title 2",
    content: "Content for Tab 2",
  },
  {
    title: "Tab 3",
    heading: "Title 3",
    content: "Content for Tab 3",
  },
];

const tabsList = document.querySelector(".tabs-list");
const content = document.querySelector(".content");
const heading = document.querySelector(".heading");

let currentTab = null;

function renderTabContent(tabData) {
  if (tabData) {
    heading.textContent = tabData.heading;
    content.textContent = tabData.content;
  }
}

document.addEventListener("DOMContentLoaded", function () {
  TABS_DATA.forEach((tab, index) => {
    const tabElement = document.createElement("div");
    tabElement.classList.add("tab");
    tabElement.dataset.id = tab.title;
    tabElement.textContent = tab.title;

    tabsList.append(tabElement);
  });

  currentTab = document.querySelector(`[data-id="${TABS_DATA[0].title}"]`);

  currentTab.classList.add("active-tab");
  renderTabContent(TABS_DATA[0]);

  tabsList.addEventListener("click", function (event) {
    const target = event.target.closest(".tab");
    if (!target) return;

    currentTab.classList.remove("active-tab");
    target.classList.add("active-tab");
    currentTab = target;

    const tabData = TABS_DATA.find((tab) => tab.title === target.dataset.id);
    renderTabContent(tabData);
  });
});
