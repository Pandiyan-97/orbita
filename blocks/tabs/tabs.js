let blockCount = 0;

export default function decorate(block) {
  blockCount += 1;
  const prefix = `tabs-${blockCount}`;

  const list = document.createElement("div");
  list.className = "tabs-list";
  list.setAttribute("role", "tablist");

  const tabs = [];
  const panels = [];

  [...block.children].forEach((row, i) => {
    const [label, panel] = row.children;
    if (!label || !panel) return;

    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "tabs-tab";
    tab.id = `${prefix}-tab-${i}`;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", `${prefix}-panel-${i}`);
    tab.textContent = label.textContent.trim();

    panel.className = "tabs-panel";
    panel.id = `${prefix}-panel-${i}`;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);

    tabs.push(tab);
    panels.push(panel);
    list.append(tab);
  });

  function select(index) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute("aria-selected", active);
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(i));
    tab.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
      if (next !== null) {
        e.preventDefault();
        select(next);
        tabs[next].focus();
      }
    });
  });

  block.textContent = "";
  block.append(list, ...panels);
  select(0);
}
