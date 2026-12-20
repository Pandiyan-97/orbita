export default function decorate(block) {
  const ul = document.createElement("ul");

  [...block.children].forEach((row) => {
    const li = document.createElement("li");

    // move both cells (image + text) from the row into the list item
    while (row.firstElementChild) li.append(row.firstElementChild);

    // label each cell so CSS can style it
    [...li.children].forEach((cell) => {
      if (cell.children.length === 1 && cell.querySelector("picture")) {
        cell.className = "cards-card-image";
      } else {
        cell.className = "cards-card-body";
      }
    });

    ul.append(li);
  });

  block.textContent = "";
  block.append(ul);
}
