#include <stdint.h>

typedef struct {
  void *FrameBuffer;
  uint32_t Width;
  uint32_t Height;
} FrameBufferType;

FrameBufferType *InitializeFrameBuffer(void);

int PutPixel(FrameBufferType *FrameBuffer, uint32_t X, uint32_t Y,
             uint32_t Color);
