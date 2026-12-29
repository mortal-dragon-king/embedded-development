# Assets — 文档静态资源目录

本目录用于存放文档中引用的图片与多媒体资源，建议按类别分目录管理：

```text
docs/assets/
├── logo.svg      # 文档站芯片波形 Logo 与 Favicon
├── gifs/         # 硬件运行实拍动图（建议压缩至 5MB 以内）
├── waveforms/    # 逻辑分析仪、示波器抓取的通信与 PWM 波形截图
└── schematics/   # 原理图截图、接线示意图与系统架构图
```

## 命名建议

使用小写字母与短横线，避免空格和中文路径，例如：

- `i2c-oled-ack-waveform.png`
- `pwm-duty-cycle-scope.png`
