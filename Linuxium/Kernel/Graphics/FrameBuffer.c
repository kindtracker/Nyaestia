#include <Drivers/WasmGpu.h>
#include <Include/Linuxium.h>
#include <Kernel/Graphics/FrameBuffer.h>

#include <stdlib.h>

static uint32_t OldWidth = 0;
static uint32_t OldHeight = 0;

FrameBufferType *InitializeFrameBuffer(void) {
  uint32_t Width = GpuGetWidth();
  uint32_t Height = GpuGetHeight();

  if ((OldWidth == Width && OldHeight == Height) && OldWidth != 0) {
    return NULL;
  }

  FrameBufferType *FrameBuffer = malloc(sizeof(FrameBufferType));
  FrameBuffer->Width = Width;
  FrameBuffer->Height = Height;
  FrameBuffer->Bps = 3;
  FrameBuffer->FrameBuffer =
      malloc(FrameBuffer->Width * FrameBuffer->Height * FrameBuffer->Bps);

  OldWidth = Width;
  OldHeight = Height;

  return FrameBuffer;
}

int PutPixel(FrameBufferType *FrameBuffer, uint32_t X, uint32_t Y,
             uint32_t Color) {
  if (X >= FrameBuffer->Width || Y >= FrameBuffer->Height) {
    return LinuxiumFail;
  }

  uint8_t *FrameBufferAddress = FrameBuffer->FrameBuffer;
  uint32_t Offset = (Y * FrameBuffer->Width + X) * 3;

  FrameBufferAddress[Offset + 2] = (Color >> 16) & 0xFF;
  FrameBufferAddress[Offset + 1] = (Color >> 8) & 0xFF;
  FrameBufferAddress[Offset + 0] = Color & 0xFF;

  return LinuxiumOk;
}

int UpdateFrameBuffer(FrameBufferType *FrameBuffer) {
  GpuUpdateFrame(FrameBuffer->FrameBuffer, FrameBuffer->Width,
                 FrameBuffer->Height);

  return LinuxiumOk;
}
