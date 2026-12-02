#include <stdlib.h>

void *_Malloc(size_t Size); // Kernel/MemoryManagent.c
void _Free(void *Pointer);  // Kernel/MemoryManagent.c

void *malloc(size_t Size) { return _Malloc(Size); }

void free(void *Pointer) { return _Free(Pointer); }
