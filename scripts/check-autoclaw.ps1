# 抓 AutoClaw 官方博客首页，记录「每周福利」相关条目，便于发现新一期
# 只做记录与提示，不自动改数据（内容仍需人工核实后才收录）
$ErrorActionPreference = 'Continue'
$Root = Split-Path -Parent $PSScriptRoot
$LogDir = Join-Path $Root 'logs'
$Log = Join-Path $LogDir 'autoclaw-check.log'
New-Item -ItemType Directory -Force -Path $LogDir | Out-Null

$url = 'https://autoclaw.zhipuai.cn/blog/news/'
$stamp = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'

try {
    $resp = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 20
    $text = [regex]::Replace($resp.Content, '<[^>]+>', ' ')
    $text = [regex]::Replace($text, '\s+', ' ')
    $hits = @([regex]::Matches($text, '每周福利[^。]{0,60}') | ForEach-Object { $_.Value.Trim() })

    $lines = @()
    $lines += "$stamp OK $url"
    if ($hits.Count -gt 0) {
        $i = 0
        foreach ($h in $hits) { $i++; $lines += "  [$i] $h" }
    }
    else {
        $lines += '  (未找到「每周福利」相关字样)'
    }
    $lines | Add-Content -Path $Log -Encoding UTF8

    $latest = if ($hits.Count -gt 0) { $hits[0].Substring(0, [Math]::Min(40, $hits[0].Length)) } else { '无' }
    Write-Output "AutoClaw 检查完成：$latest"
}
catch {
    "$stamp FAIL $($_.Exception.Message)" | Add-Content -Path $Log -Encoding UTF8
    Write-Output 'AutoClaw 检查失败（不影响发布）'
}
