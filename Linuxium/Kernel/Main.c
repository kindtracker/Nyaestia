#include <Include/Linuxium.h>
#include <Kernel/Graphics/FrameBuffer.h>
#include <Kernel/Graphics/Graphics.h>

#include <stdbool.h>
#include <stddef.h>
#include <stdlib.h>

static FrameBufferType *FrameBuffer;
static FrameBufferType *OldFrameBuffer;

int LinuxiumUpdate(void) {
  FrameBufferType *CurrentFrameBuffer = InitializeFrameBuffer();
  if (CurrentFrameBuffer != NULL && OldFrameBuffer != NULL) {
    free(FrameBuffer);
    FrameBuffer = CurrentFrameBuffer;
  }

  UpdateFrameBuffer(FrameBuffer);
  return LinuxiumOk;
}

int LinuxiumBoot(int Argc, char *Argv[]) {
  (void)Argc;
  (void)Argv;

  FrameBuffer = InitializeFrameBuffer();
  OldFrameBuffer = FrameBuffer;

  PutPixel(FrameBuffer, 0, 0, _Color(255, 0, 0));
  return 0;
}
