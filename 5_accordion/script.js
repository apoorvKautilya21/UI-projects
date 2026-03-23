const ACCORDION_ITEMS = [
  {
    heading: "Item 1",
    content: "Content for Item 1",
  },
  {
    heading: "Item 2",
    content: "Content for Item 2",
  },
  {
    heading: "Item 3",
    content: "Content for Item 3",
  },
];

let activeAccordion = null;

function getAccordionItem(heading, content) {
  const item = document.createElement("div");
  item.innerHTML = `
    <div class="item-heading">${heading}</div>
    <div class="item-content">${content}</div>
  `;
  item.classList.add("accordion-item");
  item.dataset.id = heading;
  return item;
}

function renderAccordions() {
  const accordion = document.querySelector(".accordion");
  ACCORDION_ITEMS.forEach((item) => {
    accordion.append(getAccordionItem(item.heading, item.content));
  });
}

document.addEventListener("DOMContentLoaded", function () {
  renderAccordions();
  activeAccordion = document.querySelectorAll(".item-content")[0];
  activeAccordion.classList.add("item-visible");

  document
    .querySelector(".accordion")
    .addEventListener("click", function (event) {
      const heading = event.target.closest(".item-heading");
      if (heading) {
        const content = heading.nextElementSibling;
        if (content.classList.contains("item-visible")) {
          activeAccordion.classList.remove("item-visible");
          activeAccordion = null;
        } else {
          if (activeAccordion) {
            activeAccordion.classList.remove("item-visible");
          }
          content.classList.add("item-visible");
          activeAccordion = content;
        }
      }
    });
});
