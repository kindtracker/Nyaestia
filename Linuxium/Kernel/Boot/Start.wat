(module
  (import "C" "LinuxiumBoot"
    (func $LinuxiumBoot (param i32 i32) (result i32))
  )

  (import "C" "LinuxiumUpdate"
    (func $LinuxiumUpdate (param) (result i32))
  )

  (func $Update (export "Update") (param) (result i32)
    call $LinuxiumUpdate
  )

  (func $Boot (export "Boot") (param $Argc i32) (param $Argv i32) (result i32)
    local.get $Argc
    local.get $Argv
    call $LinuxiumBoot
  )
)
