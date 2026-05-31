Set-Location $PSScriptRoot
& "C:\Program Files\nodejs\node.exe" "node_modules\next\dist\bin\next" start --port 3000 *> "$PSScriptRoot\local-server.log"
