export default function decorate(block) {
  const picture = block.querySelector("picture");

  const bg = document.createElement("div");
  bg.className = "hero-bg";
  if (picture) bg.append(picture);

  const content = document.createElement("div");
  content.className = "hero-content";

  block.querySelectorAll(":scope > div > div").forEach((cell) => {
    [...cell.children].forEach((el) => {
      const holdsPicture =
        el.tagName === "PICTURE" || el.querySelector("picture");
      if (!holdsPicture) content.append(el);
    });
  });

  block.replaceChildren(bg, content);
}
