#include "Terminal/Terminal.h"
#include <Include/Linuxium.h>
#include <Kernel/Graphics/FrameBuffer.h>
#include <Kernel/Graphics/Graphics.h>
#include <Kernel/Terminal/Terminal.h>

#include <stdbool.h>
#include <stddef.h>
#include <stdio.h>
#include <stdlib.h>

TerminalType Terminal;
FrameBufferType *FrameBuffer;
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

  InitializeTerminal(FrameBuffer, &Terminal);
  printf("Meow\n");

  return 0;
}
