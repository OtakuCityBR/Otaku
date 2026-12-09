@echo off
setlocal
cd /d "%~dp0"
echo =============================================
echo OtakuCity - Gerador automatico de pre-vias OG
echo =============================================
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0gerar_previews_og.ps1"
if errorlevel 1 (
  echo.
  echo O gerador encontrou um problema. Confira a mensagem acima.
) else (
  echo.
  echo Pronto! Agora confira as mudancas no GitHub Desktop.
)
echo.
pause
