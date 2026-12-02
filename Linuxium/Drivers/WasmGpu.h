#pragma once
#include <emscripten.h>
#include <stdint.h>

EM_IMPORT(GetFrameBuffer)
uint8_t *GpuGetFrameBuffer(void);

EM_IMPORT(GetWidth)
uint32_t GpuGetWidth(void);

EM_IMPORT(GetHeight)
uint32_t GpuGetHeight(void);
