$ErrorActionPreference = 'Stop'

Push-Location -LiteralPath (Join-Path $PSScriptRoot 'back-end')
try {
    & .\mvnw.cmd -B -ntp '-DskipTests' package
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}
finally {
    Pop-Location
}

Push-Location -LiteralPath (Join-Path $PSScriptRoot 'front-end')
try {
    if (-not (Test-Path -LiteralPath 'node_modules' -PathType Container)) {
        npm.cmd ci
        if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    }

    npm.cmd run build
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    npm.cmd run build-storybook
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}
finally {
    Pop-Location
}
