const Seed = 1036; // (Math.random() + 1).toString(36).substring(7);

let ResizeLastTime = performance.now() - 1001;

function OnResize() {
  const Now = performance.now();

  if (Now - ResizeLastTime > 1000) {
    const Width = window.innerWidth;
    const Height = window.innerHeight;

    const WallPaperUrl = `https://picsum.photos/id/${Seed}/${Width}/${Height}`;

    document.body.style.background = `url("${WallPaperUrl}")`;

    ResizeLastTime = Now;
  }
}

window.addEventListener("resize", OnResize);
OnResize();
