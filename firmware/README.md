# Firmware — 单片机固件源码

本目录用于存放各芯片平台的单片机实验工程源码、RTOS 应用与可复用模块化 C 驱动。

## 推荐目录组织方式

```text
firmware/
├── c51/               # 51 单片机系列（STC89C52 / STC15 / STC32）
├── stm32/             # STM32 系列（F1 / F4 / H7）
├── esp32/             # ESP32 系列（ESP-IDF / Wi-Fi / BLE）
├── rtos/              # FreeRTOS / RT-Thread 多任务实验工程
├── drivers/           # 与芯片解耦的可复用 C 驱动（RingBuffer / 按键状态机 / 传感器驱动）
└── projects/          # 完整综合项目固件工程
```

## 工程提交建议

- 尽量将硬件抽象层与驱动/业务逻辑解耦，便于跨芯片平台移植与复用。
- 编译产物（如 `build/`、`Objects/`、`Listings/`、`*.o`、`*.elf`、`*.hex`、`*.bin`）已由根目录 `.gitignore` 自动排除。
- 每个独立工程目录下建议放置一份简短的 `README.md`，注明目标芯片型号、工具链版本与烧录方式。
