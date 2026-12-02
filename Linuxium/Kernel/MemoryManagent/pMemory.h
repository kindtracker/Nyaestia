#pragma once
#include <stddef.h>
#include <stdint.h>

#define HeapSize (4096 * 16384)

#define PageSize 4096
#define TotalPages (HeapSize / PageSize)
#define BitmapSize (TotalPages / 8)

void *_Malloc(size_t Size);
void _Free(void *Pointer);
