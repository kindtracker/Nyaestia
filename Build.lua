local lfs = require("lfs")

local SourceFolders = {
	"Source",
	"Vendors",
}

local IncludeFolders = { "Source", "Vendors" }

local CCompiler = "cc"

local Sanitizers = "" -- e.g. "address,undefined"
local CFlags = "-Wall -Wextra"
local LDFlags = ""
local Output = "Build/Nyaestia"

function ListAllFiles(Directory)
	local Files = {}

	for File in lfs.dir(Directory) do
		if File ~= "." and File ~= ".." then
			local FullPath = Directory .. "/" .. File
			local Attributes = lfs.attributes(FullPath)

			if Attributes.mode == "directory" then
				local SubFiles = ListAllFiles(FullPath)

				for _, SubFile in ipairs(SubFiles) do
					table.insert(Files, SubFile)
				end
			else
				if File:match("%.c$") then
					table.insert(Files, FullPath)
				end
			end
		end
	end

	return Files
end

function Execute(Command)
	print(Command)

	local Success, Type, Code = os.execute(Command)
	if not Success then
		error(string.format("Command failed (exit code: %s): %s", tostring(Code), Command))
	end

	return Success
end

if Sanitizers ~= "" then
	CFlags = CFlags .. " -fsanitize=" .. Sanitizers
	LDFlags = LDFlags .. " -fsanitize=" .. Sanitizers
end

lfs.mkdir("Build")
local ObjectFiles = {}
for _, SourceFolder in ipairs(SourceFolders) do
	local Sources = ListAllFiles(SourceFolder)

	for _, CFile in ipairs(Sources) do
		local Object = "Build/" .. CFile:gsub("%.c$", ".o")
		table.insert(ObjectFiles, Object)

		local Parent = Object:match("(.+)/[^/]+$")
		if Parent then
			os.execute('mkdir -p "' .. Parent .. '"')
		end

		local Command = string.format("%s -c -o %q %q %s", CCompiler, Object, CFile, CFlags)
		Execute(Command)
	end
end

local Objects = table.concat(ObjectFiles, " ")
local Command = string.format("%s -o %s %s %s", CCompiler, Output, Objects, LDFlags)
Execute(Command)
