local Prefix = ""

local CCompiler = "emcc"
local Assembler = "wat2wasm"
local Linker = "emcc"

local CFlags =
	"-O0 -g -ffreestanding -fno-builtin -nostdlib -nostdinc -Wall -Wextra -I. -ILibc -IKernel/Libc -isystem ~/.emsdk/upstream/emscripten/cache/sysroot/include -Wno-unused-function"

local LDFlags = "-O0 -g -sSTANDALONE_WASM --no-entry"

local CFiles = {
	"Kernel/Main.c",
	"Kernel/Graphics/FrameBuffer.c",
	"Kernel/Graphics/Font.c",
	"Kernel/MemoryManagent/pMemory.c",
	"Kernel/Terminal/Terminal.c",
	"Kernel/Libc/stdio.c",
	"Libc/stdio.c",
	"Libc/stdlib.c",
	"Libc/string.c",
	"Drivers/WasmGpu.c",
}

local AssemblyFiles = {
	"Kernel/Boot/Start.wat",
}

local function Run(Command, ...)
	Command = string.format(Command, ...)
	local Success = os.execute(Command)

	print(Command)

	if Success ~= true and Success ~= 0 then
		os.exit(1)
	end
end

local ObjectFiles = {}

Run("rm -rf Build")
Run("mkdir -p Build")

for _, CFile in ipairs(CFiles) do
	local ObjectFile = "Build/" .. CFile .. ".o"
	local Folder = CFile:match("(.+)/[^/]+$")

	Run("mkdir -p Build/%s", Folder)
	Run("%s %s -c %s -o %s", CCompiler, CFlags, CFile, ObjectFile)

	table.insert(ObjectFiles, ObjectFile)
end

for _, AssemblyFile in ipairs(AssemblyFiles) do
	local ObjectFile = "Build/" .. AssemblyFile .. ".o"
	local Folder = AssemblyFile:match("(.+)/[^/]+$")

	Run("mkdir -p Build/%s", Folder)
	Run("%s --relocatable %s -o %s", Assembler, AssemblyFile, ObjectFile)

	table.insert(ObjectFiles, ObjectFile)
end

ObjectFiles = table.concat(ObjectFiles, " ")

Run("%s %s %s -o Linuxium.wasm", Linker, LDFlags, ObjectFiles)
