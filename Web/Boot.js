const Frame = document.querySelector("#Frame");
const Context = Frame.getContext("2d");

let Linuxium;

const Environment = {
  Gpu: {
    GetFrameBuffer: () => {
      return Context.getImageData(0, 0, Frame.width, Frame.height);
    },
  },
};

function Resize() {
  Canvas.width = window.innerWidth;
  Canvas.height = window.innerHeight;
}

async function Main() {
  const Response = await fetch("Linuxium.wasm");
  const Result = await WebAssembly.instantiateStreaming(
    Promise.resolve(Response),
    Environment,
  );

  Linuxium = Result.instance;
  const Return = Linuxium.exports.Boot(0, 0);
}

document.addEventListener("resize", Resize);

Main();
