#include <Include/Linuxium.h>
#include <Kernel/Graphics/FrameBuffer.h>
#include <Kernel/Terminal/Terminal.h>

#include <stdio.h>

extern FrameBufferType *FrameBuffer;
extern TerminalType Terminal;

int putchar(int Character) {
  TerminalPutChar(FrameBuffer, &Terminal, Character);
  return LinuxiumOk;
}
