#pragma once
#include <emscripten.h>
#include <stdint.h>

EM_IMPORT(GpuGetWidth)
uint32_t GpuGetWidth(void);

EM_IMPORT(GpuGetHeight)
uint32_t GpuGetHeight(void);

EM_IMPORT(GpuUpdateFrame)
void GpuUpdateFrame(uint8_t *Pointer, uint32_t Width, uint32_t Height);
