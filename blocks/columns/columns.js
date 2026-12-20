export default function decorate(block) {
  const firstRow = block.firstElementChild;
  const cellCount = firstRow ? firstRow.children.length : 0;
  block.classList.add(`columns-${cellCount}-cols`);

  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      const hasPicture = cell.querySelector("picture");
      const hasText = cell.textContent.trim() !== "";
      cell.classList.add(
        hasPicture && !hasText ? "columns-img-col" : "columns-text-col",
      );
    });
  });
}
