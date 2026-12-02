(module
  (import "C" "LinuxiumBoot"
    (func $LinuxiumBoot (param i32 i32) (result i32))
  )

  (func $Boot (export "Boot") (param $Argc i32) (param $Argv i32) (result i32)
    local.get $Argc
    local.get $Argv
    call $LinuxiumBoot
  )
)
