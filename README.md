<div align="center">

# Embedded Development

**嵌入式 C 语言 · 单片机外设驱动 · 硬件调试与踩坑记录**

*Personal notes, modular C drivers, and debugging logs for embedded systems learning.*

[![Online Docs](https://img.shields.io/badge/Docs-Embedded_Development-2563EB?style=flat-square)](https://mortal-dragon-king.github.io/embedded-development/)
[![Deploy Pages](https://github.com/mortal-dragon-king/embedded-development/actions/workflows/deploy.yml/badge.svg)](https://github.com/mortal-dragon-king/embedded-development/actions/workflows/deploy.yml)
[![Language](https://img.shields.io/badge/Language-Embedded_C-00599C?style=flat-square&logo=c&logoColor=white)](./firmware/)
[![MCU](https://img.shields.io/badge/MCU-STM32%20%7C%20ESP32-E7352C?style=flat-square)](./hardware/)
[![Host Tools](https://img.shields.io/badge/Host_Tools-Python-3776AB?style=flat-square&logo=python&logoColor=white)](./host_tools/)
[![Last Commit](https://img.shields.io/github/last-commit/mortal-dragon-king/embedded-development?style=flat-square&color=0D9488)](https://github.com/mortal-dragon-king/embedded-development/commits/main)

[在线文档站](https://mortal-dragon-king.github.io/embedded-development/) · [固件源码](./firmware/) · [踩坑日志](./docs/troubleshooting/) · [上位机工具](./host_tools/)

</div>

---

## 目录结构

本仓库采用 Monorepo 结构，统一管理电子信息基础学科笔记、嵌入式与单片机全系列文档、固件源码工程、硬件资料以及 Python 上位机与信号仿真工具：

```text
embedded-development/
├── .github/workflows/
│   └── deploy.yml              # GitHub Actions 自动构建并部署 MkDocs 至 GitHub Pages
├── docs/                       # MkDocs 在线文档站源码
│   ├── index.md                # 文档站首页（交互式信号实验室 + 多彩 Bento 导航）
│   ├── assets/                 # 实拍动图、逻辑分析仪/示波器波形截图、原理图与图标
│   ├── stylesheets/            # 文档站自定义视觉样式
│   ├── javascripts/            # KaTeX 数学公式与交互式信号画布脚本
│   ├── 00-foundations/         # 电子与信号基础
│   │   ├── circuit-analysis/   # 电路分析
│   │   ├── analog-electronics/ # 模拟电子技术
│   │   ├── digital-electronics/# 数字电子技术
│   │   └── signals-and-systems/# 信号与线性系统
│   ├── 01-embedded-c/          # 嵌入式 C 核心专题笔记
│   ├── 02-mcu/                 # 单片机与嵌入式平台
│   │   ├── c51/                # 51 单片机系列（STC89 / STC15 / STC32）
│   │   ├── stm32/              # STM32 系列（Cortex-M）
│   │   ├── esp32/              # ESP32 系列（Wi-Fi / BLE）
│   │   ├── rtos/               # RTOS 实时操作系统（FreeRTOS / RT-Thread）
│   │   └── embedded-linux/     # 嵌入式 Linux 拓展
│   ├── 02-peripherals/         # 外设驱动与通信总线时序分析
│   ├── 03-project/             # 综合项目设计与复盘
│   └── troubleshooting/        # 问题排查与踩坑日志
├── firmware/                   # 单片机固件源码与模块化 C 驱动（51 / STM32 / ESP32 / RTOS）
├── hardware/                   # 引脚分配表、接线说明、电路仿真与 BOM 物料清单
├── host_tools/                 # Python 串口上位机、数据分析与信号仿真脚本
├── mkdocs.yml                  # MkDocs + Material 站点配置
├── requirements.txt            # 文档站 Python 依赖
└── README.md                   # 仓库总览
```

## 知识库板块导航

| 领域 | 路径 | 收录内容 |
| :--- | :--- | :--- |
| **电子与信号基础** | [`docs/00-foundations/`](./docs/00-foundations/) | 电路分析、模拟电子技术、数字电子技术、信号与线性系统 |
| **嵌入式 C 专题** | [`docs/01-embedded-c/`](./docs/01-embedded-c/) | 指针、内存布局、位操作、关键字语义、状态机与模块化设计 |
| **单片机与嵌入式** | [`docs/02-mcu/`](./docs/02-mcu/) | 51 系列、STM32 系列、ESP32 系列、RTOS 与嵌入式 Linux |
| **外设与通信总线** | [`docs/02-peripherals/`](./docs/02-peripherals/) | GPIO、TIM/PWM、UART/DMA、I2C、SPI、CAN、ADC/DAC 与实测波形 |
| **综合项目档案** | [`docs/03-project/`](./docs/03-project/) | 软硬件系统架构设计、协议定义、实测数据与复盘 |
| **问题排查日志** | [`docs/troubleshooting/`](./docs/troubleshooting/) | 硬件故障、时序异常、HardFault 与工具链排错记录 |
| **工程与工具仓库** | [`firmware/`](./firmware/) · [`hardware/`](./hardware/) · [`host_tools/`](./host_tools/) | 单片机固件代码、硬件引脚与 BOM、Python 上位机及仿真脚本 |

## 本地预览文档站

```powershell
# 1. 进入仓库目录
cd C:\Users\mortal\Desktop\embedded-development

# 2. 首次运行创建虚拟环境并安装依赖（如尚未创建）
python -m venv .venv
.\.venv\Scripts\pip.exe install -r requirements.txt

# 3. 启动本地热重载预览（默认 http://127.0.0.1:8000）
.\.venv\Scripts\mkdocs.exe serve

# 4. 严格模式构建校验
.\.venv\Scripts\mkdocs.exe build --strict
```
