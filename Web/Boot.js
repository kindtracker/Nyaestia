const Frame = document.querySelector("#Frame");
const Context = Frame.getContext("2d");

let Linuxium;
let Memory;

const Environment = {
  env: {
    GpuGetWidth: () => {
      return Frame.width;
    },

    GpuGetHeight: () => {
      return Frame.height;
    },

    GpuUpdateFrame: (Pointer, Width, Height) => {
      const Size = Width * Height * 3;

      const RGB = new Uint8Array(Memory.buffer, Pointer, Size);
      const RGBA = new Uint8ClampedArray(Width * Height * 4);

      for (let Idx = 0; Idx < Width * Height; Idx++) {
        RGBA[Idx * 4] = RGB[Idx * 3];
        RGBA[Idx * 4 + 1] = RGB[Idx * 3 + 1];
        RGBA[Idx * 4 + 2] = RGB[Idx * 3 + 2];
        RGBA[Idx * 4 + 3] = 255;
      }

      const Image = new ImageData(RGBA, Width, Height);
      Context.putImageData(Image, 0, 0);
    },
  },
};

function Resize() {
  Frame.width = window.innerWidth;
  Frame.height = window.innerHeight;
}

async function Main() {
  const Response = await fetch("Linuxium.wasm");
  const Result = await WebAssembly.instantiateStreaming(Response, Environment);

  Linuxium = Result.instance;
  Memory = Linuxium.exports.memory;

  Resize();

  Linuxium.exports.Boot(0, 0);

  while (true) {
    Linuxium.exports.Update();
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
}

window.addEventListener("resize", Resize);

Main();
