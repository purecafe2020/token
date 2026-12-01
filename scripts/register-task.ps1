# 注册 Windows 计划任务：定时检查并发布（幂等，无变更自动跳过）
# 用法：
#   每 30 分钟一次（推荐）：powershell -ExecutionPolicy Bypass -File scripts\register-task.ps1 -EveryMinutes 30
#   每天固定几个时间点：  ... -File scripts\register-task.ps1 -At 08:30 -EveryHours 3 -Times 5
param(
    [string]$At = '08:30',
    [int]$EveryHours = 3,
    [int]$Times = 5,
    [int]$EveryMinutes = 0
)

$ErrorActionPreference = 'Stop'
$TaskName = 'AI-Token-Daily-Publish'
$Script   = Join-Path $PSScriptRoot 'publish.ps1'

if (-not (Test-Path $Script)) { throw "找不到脚本：$Script" }

if ($EveryMinutes -gt 0) {
    # 重复间隔触发器：从现在起每 N 分钟跑一次，覆盖「随时提交都能自动上线」
    $start = [datetime]::ParseExact($At, 'HH:mm', $null)
    if ($start -lt (Get-Date)) { $start = $start.AddDays(1) }
    $triggers = @(New-ScheduledTaskTrigger -Once -At $start `
            -RepetitionInterval (New-TimeSpan -Minutes $EveryMinutes) `
            -RepetitionDuration (New-TimeSpan -Days 3650))
    $scheduleText = "每 $EveryMinutes 分钟（自 $($start.ToString('yyyy-MM-dd HH:mm')) 起）"
}
else {
    $base = [datetime]::ParseExact($At, 'HH:mm', $null)
    $schedule = @()
    for ($i = 0; $i -lt $Times; $i++) {
        $schedule += $base.AddHours($EveryHours * $i).ToString('HH:mm')
    }
    $triggers = @($schedule | ForEach-Object { New-ScheduledTaskTrigger -Daily -At $_ })
    $scheduleText = "每天 $($schedule -join ' / ')"
}

$action = New-ScheduledTaskAction -Execute 'powershell.exe' `
    -Argument "-NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$Script`""

$settings = New-ScheduledTaskSettingsSet `
    -StartWhenAvailable `
    -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries `
    -MultipleInstances IgnoreNew `
    -ExecutionTimeLimit (New-TimeSpan -Minutes 25)

$principal = New-ScheduledTaskPrincipal `
    -UserId "$env:USERDOMAIN\$env:USERNAME" `
    -LogonType Interactive `
    -RunLevel Limited

try {
    Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $triggers `
        -Settings $settings -Principal $principal -Force `
        -Description "$scheduleText 检查看板是否已更新：已更新则提交推送并触发 Cloudflare 重建，未更新则跳过（不会伪造内容）。" | Out-Null

    Write-Host "已注册计划任务：$TaskName" -ForegroundColor Green
    Write-Host "运行时间：$scheduleText"
    Write-Host "查看状态：Get-ScheduledTaskInfo -TaskName $TaskName"
    Write-Host "立即测试：Start-ScheduledTask -TaskName $TaskName"
    Write-Host "删除任务：Unregister-ScheduledTask -TaskName $TaskName -Confirm:`$false"
}
catch {
    Write-Host ('注册失败：' + $_.Exception.Message) -ForegroundColor Red
    Write-Host '可尝试用「以管理员身份运行 PowerShell」后重试。' -ForegroundColor Yellow
    exit 1
}
