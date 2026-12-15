const Sidebar = document.querySelector(".Sidebar");
const Resize = document.querySelector(".SidebarResize");

let IsDragging = false;

Resize.addEventListener("mousedown", () => {
  IsDragging = true;
  document.body.style.cursor = "ew-resize";
  document.body.style.userSelect = "none";
});

document.addEventListener("mousemove", (Event) => {
  if (!IsDragging) return;

  const Width = Event.clientX;

  if (Width < 64 || Width > 500) return;

  document.documentElement.style.setProperty("--SidebarWidth", `${Width}px`);
});

document.addEventListener("mouseup", () => {
  IsDragging = false;
  document.body.style.cursor = "";
  document.body.style.userSelect = "";
});
