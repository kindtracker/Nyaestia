#include <Kernel/Graphics/FrameBuffer.h>
#include <Kernel/Graphics/Graphics.h>

int LinuxiumBoot(int Argc, char *Argv[]) {
  (void)Argc;
  (void)Argv;

  FrameBufferType *FrameBuffer = InitializeFrameBuffer();

  PutPixel(FrameBuffer, 0, 0, _Color(255, 0, 0));

  UpdateFrameBuffer(FrameBuffer);

  return 0;
}
