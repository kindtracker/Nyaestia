#include <Include/Linuxium.h>
#include <Kernel/Graphics/FrameBuffer.h>
#include <Kernel/Graphics/Graphics.h>

#include <stdbool.h>

static FrameBufferType *FrameBuffer;

int LinuxiumUpdate(void) {
  UpdateFrameBuffer(FrameBuffer);
  return LinuxiumOk;
}

int LinuxiumBoot(int Argc, char *Argv[]) {
  (void)Argc;
  (void)Argv;

  FrameBuffer = InitializeFrameBuffer();

  PutPixel(FrameBuffer, 0, 0, _Color(255, 0, 0));
  return 0;
}
