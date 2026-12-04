# 国内镜像部署：把 index.html 同步到腾讯云 CloudBase 静态托管
# 由 publish.ps1 在推送成功后调用；未配置时静默跳过，失败不影响主站
$ErrorActionPreference = 'Stop'
# 用法：powershell -File deploy-mirror.ps1           正常增量部署
#       powershell -File deploy-mirror.ps1 -DryRun   只打印将上传的文件，不上传
$DryRun = $false
if ($args -contains '-DryRun') { $DryRun = $true }

$Root    = Split-Path -Parent $PSScriptRoot
$LogDir  = Join-Path $Root 'logs'
$LogFile = Join-Path $LogDir 'mirror.log'

New-Item -ItemType Directory -Force -Path $LogDir | Out-Null

function Write-Log([string]$Message) {
    $line = '{0}  {1}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Message
    Write-Host $line
    Add-Content -Path $LogFile -Value $line -Encoding UTF8
}

Set-Location $Root

try {
    $configPath = Join-Path $Root 'mirror.config.json'
    if (-not (Test-Path $configPath)) {
        Write-Log '未找到 mirror.config.json，跳过国内镜像。'
        exit 0
    }

    $config = Get-Content -Path $configPath -Raw -Encoding UTF8 | ConvertFrom-Json
    if (-not $config.enabled) {
        Write-Log 'mirror.config.json 中 enabled=false，跳过国内镜像。'
        exit 0
    }
    if ([string]::IsNullOrWhiteSpace($config.envId)) {
        Write-Log 'envId 为空，跳过国内镜像（见 MIRROR.md 第三节）。'
        exit 0
    }

    $tcb = Get-Command tcb -ErrorAction SilentlyContinue
    if (-not $tcb) {
        Write-Log '未找到 tcb 命令：请先执行 npm i -g @cloudbase/cli 并 tcb login。'
        exit 1
    }

    $allTargets = @(
        'index.html', 'en/index.html', 'og-image.png', 'og-image-en.png', 'sitemap.xml', 'robots.txt', 'ads.txt',
        'about/index.html', 'privacy/index.html', 'contact/index.html',
        'en/about/index.html', 'en/privacy/index.html', 'en/contact/index.html',
        'guides/index.html', 'guides/qiniu-conatus-free-tokens/index.html',
        'guides/aliyun-bailian-free-tokens/index.html', 'guides/openrouter-free-models/index.html',
        'guides/black-friday-ai-credits-calendar/index.html',
        'feed/index.html', 'credits/index.html', 'compute/index.html', 'data/index.html', 'use-cases/index.html',
        'favicon.svg', 'favicon-32.png', 'favicon-192.png', 'apple-touch-icon.png'
    ) | Where-Object { Test-Path (Join-Path $Root $_) }

    # 增量：只上传「上次成功部署的 commit」以来变过的站点文件，避免每次都全量传 27 个
    $stampPath = Join-Path $LogDir 'last-deployed.txt'
    $lastCommit = ''
    if (Test-Path $stampPath) { $lastCommit = (Get-Content -Path $stampPath -Raw).Trim() }
    $haveBase = $false
    if ($lastCommit) {
        $prevE = $ErrorActionPreference; $ErrorActionPreference = 'Continue'
        & git cat-file -e "$lastCommit^{commit}" 2>$null
        if ($LASTEXITCODE -eq 0) { $haveBase = $true }
        $ErrorActionPreference = $prevE
    }

    if ($haveBase) {
        $prevE = $ErrorActionPreference; $ErrorActionPreference = 'Continue'
        $changed = @(& git diff --name-only $lastCommit HEAD 2>$null)
        $dirty = @(& git diff --name-only HEAD 2>$null)
        $ErrorActionPreference = $prevE
        $changed = @(@($changed) + @($dirty) | Where-Object { $_ })
        $targets = @($allTargets | Where-Object { $changed -contains $_ })
        if ($targets.Count -eq 0) {
            Write-Log ("自 " + $lastCommit.Substring(0, [Math]::Min(7, $lastCommit.Length)) + " 以来站点文件无变化，跳过镜像上传。")
            exit 0
        }
        Write-Log ("增量部署：" + $targets.Count + " 个文件（基线 " + $lastCommit.Substring(0, [Math]::Min(7, $lastCommit.Length)) + "）。")
    }
    else {
        $targets = $allTargets
        Write-Log ('全量部署：' + @($targets).Count + ' 个文件（无部署基线）。')
    }

    Write-Log ('待上传：' + ($targets -join '、'))
    if ($DryRun) {
        Write-Log '[-DryRun] 仅预览，不上传。'
        exit 0
    }

    $failed = @()
    foreach ($file in $targets) {
        $prev = $ErrorActionPreference
        $ErrorActionPreference = 'Continue'
        $output = & tcb hosting deploy $file $file -e $config.envId 2>&1
        $code = $LASTEXITCODE
        $ErrorActionPreference = $prev

        $text = (($output | ForEach-Object { "$_" }) -join "`n").Trim()
        if ($text) { Write-Log ("[$file] " + $text) }
        if ($code -ne 0) {
            $failed += $file
            Write-Log "[$file] 部署失败（退出码 $code）。"
        }
    }

    if ($failed.Count -gt 0) {
        Write-Log ('以下文件部署失败：' + ($failed -join '、'))
        exit 1
    }

    Write-Log ('镜像部署成功（' + @($targets).Count + ' 个文件）。')
    exit 0
}
catch {
    Write-Log ('错误：' + $_.Exception.Message)
    exit 1
}