const Sidebar = document.querySelector(".Sidebar");
const TabContents = document.querySelector(".TabContents");
const Resize = document.querySelector(".SidebarResize");
const ContextMenu = document.querySelector(".ContextMenu");

const Tabs = [];
let IsDragging = false;
let ActiveTab = null;
let ContextTab = null;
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
  if (Image) TabImage.src = Image;

  const TabName = document.createElement("span");
  TabName.innerText = Name;

  Element.append(TabImage, TabName);

  const Content = document.createElement("main");
  Content.className = "TabContent";
  Content.hidden = true;

  Sidebar.append(Element);
  TabContents.append(Content);

  const Tab = { Id, Name, Image, Element, Content };
  Tabs.push(Tab);

  Element.onclick = () => SwitchTab(Id);

  Element.addEventListener("contextmenu", (Event) => {
    Event.preventDefault();
    ContextTab = Id;
    ShowContextMenu(Event, true);
  });

  SwitchTab(Id);
  OnCreate(Content);

  return Tab;
}

function SwitchTab(Id) {
  if (!Tabs.some((Tab) => Tab.Id === Id)) return;

  ActiveTab = Id;

  Tabs.forEach((Tab) => {
    Tab.Element.classList.toggle("active", Tab.Id === Id);
    Tab.Content.hidden = Tab.Id !== Id;
  });
}

function RemoveTab(Id) {
  const Index = Tabs.findIndex((Tab) => Tab.Id === Id);
  if (Index < 0) return;

  const [Tab] = Tabs.splice(Index, 1);

  Tab.Element.remove();
  Tab.Content.remove();

  if (ActiveTab === Id) {
    ActiveTab = null;

    if (Tabs.length) {
      SwitchTab(Tabs[Math.max(0, Index - 1)].Id);
    } else {
      CreateTab();
    }
  }
}

function ShowContextMenu(Event, IsTab = false) {
  ContextMenu.hidden = false;
  ContextMenu.style.top = `${Event.clientY}px`;
  ContextMenu.style.left = `${Event.clientX}px`;

  ContextMenu.querySelectorAll("button").forEach((Button) => {
    Button.hidden = Button.dataset.action !== "new" && !IsTab;
  });
}

Sidebar.addEventListener("contextmenu", (Event) => {
  if (Event.target.closest(".Tab")) return;

  Event.preventDefault();
  ContextTab = null;
  ShowContextMenu(Event);
});

document.addEventListener("mousedown", (Event) => {
  if (!ContextMenu.contains(Event.target)) {
    ContextMenu.hidden = true;
  }
});

ContextMenu.addEventListener("contextmenu", (Event) => {
  Event.preventDefault();
});

ContextMenu.addEventListener("click", (Event) => {
  const Action = Event.target.closest("button")?.dataset.action;
  if (!Action) return;

  const Tab = Tabs.find((Tab) => Tab.Id === ContextTab);

  switch (Action) {
    case "new":
      CreateTab();
      break;

    case "reload":
      if (Tab) Tab.Content.dispatchEvent(new window.Event("tabreload"));
      break;

    case "mute":
      if (Tab) Tab.Muted = !Tab.Muted;
      break;

    case "duplicate":
      if (Tab) {
        CreateTab(Tab.Name, Tab.Image, (Content) => {
          Content.innerHTML = Tab.Content.innerHTML;
        });
      }
      break;

    case "close":
      if (Tab) RemoveTab(Tab.Id);
      break;
  }

  ContextMenu.hidden = true;
});

CreateTab("Home", null, (Content) => {
  Content.innerHTML = "<h1>Meow</h1>";
});
