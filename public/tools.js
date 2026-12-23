addEventListener("load", async () => {
  const box = document.querySelector("#tools"), grid = box?.querySelector(".grid-tools");
  if (!grid) return;
  const res = await fetch("/api/tools");
  if (!res.ok) return;
  const tools = await res.json();
  if (!tools.length) return;
  const empty = grid.previousElementSibling, search = box.querySelector("input"), select = box.querySelector("select");
  if (empty?.tagName === "P") empty.hidden = true;
  const add = (parent, tag, text) => parent.appendChild(Object.assign(document.createElement(tag), { textContent: text }));
  new Set(tools.map(t => t.category)).forEach(c => select && (add(select, "option", c).value = c));
  const draw = () => {
    const q = (search?.value || "").trim().toLowerCase(), cat = select?.value || "";
    grid.replaceChildren();
    tools.filter(t => (!cat || t.category === cat) && (t.title + " " + t.summary).toLowerCase().includes(q)).forEach(t => {
      const a = add(grid, "a", "");
      a.href = "/tools/" + t.slug;
      a.style.cssText = "display:block;padding:20px;border:1px solid #8fb4ff55;border-radius:14px";
      if (t.imageUrl) Object.assign(add(a, "img", ""), { src: t.imageUrl, alt: "" }).style.cssText = "width:100%;border-radius:8px";
      add(a, "h3", t.title).style.fontSize = "20px";
      add(a, "p", t.summary);
      add(a, "small", t.category);
    });
  };
  search?.addEventListener("input", draw);
  select?.addEventListener("change", draw);
  draw();
});
