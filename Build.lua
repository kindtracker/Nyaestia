local function Run(Command, ...)
	Command = string.format(Command, ...)
	local Success = os.execute(Command)

	if Success ~= true and Success ~= 0 then
		os.exit(1)
	end
end

Run("cd Linuxium; lua Build.lua")
Run("cp Linuxium/Linuxium.wasm Web/")
