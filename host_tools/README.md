# Host Tools — Python 上位机与数据分析脚本

本目录用于存放与单片机联调的 Python 工具脚本，例如串口收发助手、自定义帧协议解析器、实时波形绘制以及采样数据 CSV 导出分析脚本。

## 建议环境配置

```bash
python -m venv .venv
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
# 安装常用串口与数据分析库（按需）
pip install pyserial matplotlib numpy
```

## 目录规划

- 串口调试与协议收发测试脚本（如 `serial_monitor.py`）
- 实时曲线绘图与数据记录工具（如 `live_plotter.py`）
- 离线日志解析与统计脚本（如 `log_analyzer.py`）
