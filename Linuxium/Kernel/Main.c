#include "Terminal/Terminal.h"
#include <Include/Linuxium.h>
#include <Kernel/Graphics/FrameBuffer.h>
#include <Kernel/Graphics/Graphics.h>
#include <Kernel/Terminal/Terminal.h>

#include <stdbool.h>
#include <stddef.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

TerminalType Terminal;
FrameBufferType *FrameBuffer;
static FrameBufferType *OldFrameBuffer;

int LinuxiumUpdate(void) {
  FrameBufferType *CurrentFrameBuffer = InitializeFrameBuffer();

  if (CurrentFrameBuffer != NULL && OldFrameBuffer != NULL) {
    uint32_t Width = OldFrameBuffer->Width < CurrentFrameBuffer->Width
                         ? OldFrameBuffer->Width
                         : CurrentFrameBuffer->Width;

    uint32_t Height = OldFrameBuffer->Height < CurrentFrameBuffer->Height
                          ? OldFrameBuffer->Height
                          : CurrentFrameBuffer->Height;

    uint32_t Bps = OldFrameBuffer->Bps < CurrentFrameBuffer->Bps
                       ? OldFrameBuffer->Bps
                       : CurrentFrameBuffer->Bps;

    for (uint32_t Y = 0; Y < Height; Y++) {
      memcpy((uint8_t *)CurrentFrameBuffer->FrameBuffer +
                 Y * CurrentFrameBuffer->Width * CurrentFrameBuffer->Bps,
             (uint8_t *)OldFrameBuffer->FrameBuffer +
                 Y * OldFrameBuffer->Width * OldFrameBuffer->Bps,
             Width * Bps);
    }

    free(OldFrameBuffer->FrameBuffer);
    free(OldFrameBuffer);
  }

  if (CurrentFrameBuffer != NULL) {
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
