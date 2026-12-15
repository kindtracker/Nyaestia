const Resize = document.querySelector(".SidebarResize");
let IsDragging = false;

const Sidebar = document.querySelector(".Sidebar");
const TabContents = document.querySelector(".TabContents");
const Tabs = [];
let ActiveTab = null;
let NextId = 1;

Resize.addEventListener("mousedown", () => {
  IsDragging = true;
  document.body.style.userSelect = "none";
});

document.addEventListener("mousemove", (Event) => {
  if (!IsDragging) return;
  document.documentElement.style.setProperty(
    "--SidebarWidth",
    `${Event.clientX}px`,
  );
});

document.addEventListener("mouseup", () => {
  IsDragging = false;
  document.body.style.userSelect = "";
});

function CreateTab(Name = "New Tab", Image, OnCreate = () => {}) {
  const Id = NextId++;
  const Element = document.createElement("div");
  Element.className = "Tab";

  const TabImage = document.createElement("img");

  if (Image) {
    TabImage.src = Image;
  }

  const TabName = document.createElement("span");
  TabName.innerText = Name;

  Element.append(TabImage);
  Element.append(TabName);

  const Content = document.createElement("main");
  Content.className = "TabContent";
  Content.hidden = true;

  Sidebar.append(Element);
  TabContents.append(Content);

  Tabs.push({ Id, Element, Content });

  Element.onclick = () => SwitchTab(Id);
  SwitchTab(Id);

  console.log(OnCreate);
  OnCreate(Content);
}

function SwitchTab(Id) {
  ActiveTab = Id;

  Tabs.forEach((Tab) => {
    Tab.Element.classList.toggle("Active", Tab.Id === Id);
    Tab.Content.hidden = Tab.Id !== Id;
  });
}

function RemoveTab(Id) {
  const Index = Tabs.findIndex((Tab) => Tab.Id === Id);
  if (Index < 0) return;

  const [Tab] = Tabs.splice(Index, 1);
  Tab.Element.remove();
  Tab.Content.remove();

  if (ActiveTab === Id && Tabs.length)
    SwitchTab(Tabs[Math.max(0, Index - 1)].Id);
}

CreateTab("Home", null, (Content) => {
  Content.innerHTML = "<h1>Home</h1>";
});
