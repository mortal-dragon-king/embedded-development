<div align="center">

<a href="https://mortal-dragon-king.github.io/embedded-development/">
  <img src="./docs/assets/github-banner.png" alt="Embedded Development — 电子信息与嵌入式系统工程知识库" width="100%" />
</a>

<br />
<br />

[![Online Docs](https://img.shields.io/badge/Live_Docs-立即访问在线文档站-0EA5E9?style=for-the-badge&logo=materialformkdocs&logoColor=white)](https://mortal-dragon-king.github.io/embedded-development/)
[![Deploy Pages](https://img.shields.io/github/actions/workflow/status/mortal-dragon-king/embedded-development/deploy.yml?style=for-the-badge&label=GitHub_Pages&logo=githubactions&logoColor=white)](https://github.com/mortal-dragon-king/embedded-development/actions/workflows/deploy.yml)
[![GitHub Stars](https://img.shields.io/github/stars/mortal-dragon-king/embedded-development?style=for-the-badge&color=F59E0B&logo=github)](https://github.com/mortal-dragon-king/embedded-development/stargazers)
[![License](https://img.shields.io/badge/License-MIT_%7C_CC--BY--NC--SA-10B981?style=for-the-badge)](./LICENSE)

[![Completed Chapters](https://img.shields.io/badge/教材精讲-28_章已完结-3B82F6?style=flat-square)](https://mortal-dragon-king.github.io/embedded-development/00-foundations/)
[![KaTeX Formulas](https://img.shields.io/badge/公式推导-10,400+_KaTeX-8B5CF6?style=flat-square)](https://mortal-dragon-king.github.io/embedded-development/00-foundations/)
[![HD Figures](https://img.shields.io/badge/高清配图-250+_张原图与矢量图-14B8A6?style=flat-square)](./docs/assets/)
[![Embedded Stack](https://img.shields.io/badge/MCU-51_%7C_STM32_%7C_ESP32_%7C_RTOS-EF4444?style=flat-square)](./docs/02-mcu/)
[![Last Commit](https://img.shields.io/github/last-commit/mortal-dragon-king/embedded-development?style=flat-square&color=64748B)](https://github.com/mortal-dragon-king/embedded-development/commits/main)

<p>
  <b><a href="https://mortal-dragon-king.github.io/embedded-development/">🚀 在线文档站（推荐阅读）</a></b>
  &nbsp;·&nbsp;
  <a href="https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/">⚡ 电路分析（16 章）</a>
  &nbsp;·&nbsp;
  <a href="https://mortal-dragon-king.github.io/embedded-development/00-foundations/analog-electronics/">🎛️ 模拟电子技术（12 章+习题）</a>
  &nbsp;·&nbsp;
  <a href="./firmware/">💻 固件源码</a>
  &nbsp;·&nbsp;
  <a href="./host_tools/">🐍 上位机工具</a>
</p>

</div>

> **💡 阅读建议**：本仓库源码面向 **MkDocs Material + KaTeX + 自定义科技主题** 深度排版，包含可折叠的**教材严格公式推导**、**图片点击放大/滚轮缩放**与**交互式信号实验室**。直接点开 GitHub 原始 `.md` 文件会丢失大量排版特效，强烈建议点击上方链接前往 **[在线文档站](https://mortal-dragon-king.github.io/embedded-development/)** 获得最佳阅读体验！

---

## ✨ 在线文档站实景预览

<div align="center">
  <a href="https://mortal-dragon-king.github.io/embedded-development/">
    <img src="./docs/assets/site-preview.png" alt="Embedded Development 在线文档站实景预览" width="100%" />
  </a>
</div>

- **教材级精讲与严格推导**：不只是结论速记，每章均按经典教材脉络提供**可对照课本通读的逐步公式推导**（支持一键展开/折叠）。
- **高清电路原图与矢量波形**：250+ 张 300 DPI 去水印高清教材/辅导书原图、SVG 矢量特性曲线与知识脉络思维导图，全图逐张人工核验。
- **全栈理工科知识体系**：贯通 **电子信息底层理论（电路 / 模电 / 数电 / 信号）** 与 **嵌入式软硬件工程实践（C / 51 / STM32 / ESP32 / RTOS / 外设总线 / 排错）**。
- **零门槛搜索与双主题切换**：全站中文瞬时检索、亮色/暗色主题切换、代码块一键复制、GitHub Actions 推送即自动部署。

---

## 🗺️ 知识体系与当前进度

| 领域 | 核心专题 | 当前进度 | 成果规模 | 在线直达 |
| :--- | :--- | :---: | :--- | :---: |
| **电子与信号基础** | **电路分析**（张小梅《电路分析》第 2 版） | ✅ **已完结** | 16/16 章 · 49 张教材原图 + 思维导图 · 4,753 条公式 | [在线阅读 →](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/) |
| **电子与信号基础** | **模拟电子技术**（康华光《模电》第 7 版 + 官方辅导书） | ✅ **已完结** | 12/12 章（含 SPICE 仿真）· 145 张原图 · 疑难 Q&A + 50+ 题精解 · 5,687 条公式 | [在线阅读 →](https://mortal-dragon-king.github.io/embedded-development/00-foundations/analog-electronics/) |
| **电子与信号基础** | 数字电子技术 · 信号与线性系统 | 🚧 **规划建设中** | 知识架构与导航已就绪 | [查看板块 →](https://mortal-dragon-king.github.io/embedded-development/00-foundations/) |
| **嵌入式 C 专题** | 指针、内存布局、位操作、状态机与模块化 | 🚧 **持续更新中** | 框架与笔记模板已就绪 | [查看板块 →](https://mortal-dragon-king.github.io/embedded-development/01-embedded-c/) |
| **单片机与嵌入式** | 51 系列 · STM32 · ESP32 · RTOS · Embedded Linux | 🚧 **持续更新中** | 5 大平台独立子栏目 | [查看板块 →](https://mortal-dragon-king.github.io/embedded-development/02-mcu/) |
| **外设与通信总线** | GPIO · TIM/PWM · UART/DMA · I2C · SPI · CAN · ADC | 🚧 **持续更新中** | 驱动笔记与时序波形归档 | [查看板块 →](https://mortal-dragon-king.github.io/embedded-development/02-peripherals/) |
| **项目与排错档案** | 综合项目复盘 · 硬件/总线/HardFault 踩坑日志 | 🚧 **持续更新中** | 标准化排错日志模板 | [查看板块 →](https://mortal-dragon-king.github.io/embedded-development/troubleshooting/) |
| **代码与硬件仓库** | [`firmware/`](./firmware/) · [`hardware/`](./hardware/) · [`host_tools/`](./host_tools/) | 🚧 **持续积累中** | 固件源码 · 引脚/BOM · Python 上位机 | [浏览源码 →](./firmware/) |

---

## 📚 已完结学科章节直达

<details>
<summary><b>⚡ 《电路分析（第 2 版）》全 16 章完整目录（点击展开直达各章）</b></summary>
<br />

1. [第 1 章 电路的基本概念与电路定律](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/01-basic-concepts-laws/)
2. [第 2 章 电阻电路的等效变换](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/02-resistive-equivalence/)
3. [第 3 章 电阻电路的一般分析方法](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/03-general-analysis-methods/)
4. [第 4 章 电路定理](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/04-circuit-theorems/)
5. [第 5 章 含有运算放大器的电阻电路](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/05-opamp-resistive-circuits/)
6. [第 6 章 简单非线性电阻电路分析](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/06-nonlinear-resistive-circuits/)
7. [第 7 章 储能元件](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/07-energy-storage-elements/)
8. [第 8 章 动态电路的时域分析](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/08-time-domain-dynamic-analysis/)
9. [第 9 章 正弦量与相量](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/09-sinusoids-and-phasors/)
10. [第 10 章 正弦稳态电路分析](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/10-sinusoidal-steady-state/)
11. [第 11 章 含有磁耦合元件的正弦稳态电路分析](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/11-magnetically-coupled-circuits/)
12. [第 12 章 三相电路分析](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/12-three-phase-circuits/)
13. [第 13 章 非正弦周期信号激励下的稳态电路分析](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/13-nonsinusoidal-periodic-steady-state/)
14. [第 14 章 正弦交流电路的频率特性](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/14-frequency-characteristics/)
15. [第 15 章 电路的复频域分析](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/15-complex-frequency-laplace/)
16. [第 16 章 二端口网络分析](https://mortal-dragon-king.github.io/embedded-development/00-foundations/circuit-analysis/16-two-port-networks/)

</details>

<details>
<summary><b>🎛️ 《电子技术基础·模拟部分（第 7 版）》全 12 章完整目录（含辅导书疑难解答与经典习题精解）</b></summary>
<br />

1. [第 1 章 绪论](https://mortal-dragon-king.github.io/embedded-development/00-foundations/analog-electronics/01-introduction/)
2. [第 2 章 运算放大器](https://mortal-dragon-king.github.io/embedded-development/00-foundations/analog-electronics/02-operational-amplifiers/)
3. [第 3 章 二极管及其基本电路](https://mortal-dragon-king.github.io/embedded-development/00-foundations/analog-electronics/03-diodes-and-circuits/)
4. [第 4 章 场效应三极管及其放大电路](https://mortal-dragon-king.github.io/embedded-development/00-foundations/analog-electronics/04-mosfet-amplifiers/)
5. [第 5 章 双极结型三极管及其放大电路](https://mortal-dragon-king.github.io/embedded-development/00-foundations/analog-electronics/05-bjt-amplifiers/)
6. [第 6 章 频率响应](https://mortal-dragon-king.github.io/embedded-development/00-foundations/analog-electronics/06-frequency-response/)
7. [第 7 章 模拟集成电路](https://mortal-dragon-king.github.io/embedded-development/00-foundations/analog-electronics/07-analog-ic/)
8. [第 8 章 反馈放大电路](https://mortal-dragon-king.github.io/embedded-development/00-foundations/analog-electronics/08-feedback-amplifiers/)
9. [第 9 章 功率放大电路](https://mortal-dragon-king.github.io/embedded-development/00-foundations/analog-electronics/09-power-amplifiers/)
10. [第 10 章 信号处理与信号产生电路](https://mortal-dragon-king.github.io/embedded-development/00-foundations/analog-electronics/10-signal-processing-generation/)
11. [第 11 章 直流稳压电源](https://mortal-dragon-king.github.io/embedded-development/00-foundations/analog-electronics/11-dc-power-supplies/)
12. [第 12 章 模拟电路的 SPICE 计算机仿真（PSpice / OrCAD）](https://mortal-dragon-king.github.io/embedded-development/00-foundations/analog-electronics/12-spice-simulation/)

</details>

---

## 🏗️ 仓库目录结构

<details>
<summary><b>点击展开完整 Monorepo 目录树</b></summary>

```text
embedded-development/
├── .github/workflows/
│   └── deploy.yml              # GitHub Actions 自动构建并部署至 GitHub Pages
├── docs/                       # MkDocs Material 在线文档站源码
│   ├── index.md                # 文档站首页（交互式信号实验室 + Bento 导航）
│   ├── assets/                 # 教材高清原图、矢量电路/波形图、封面与图标
│   ├── stylesheets/            # 深色科技风自定义样式
│   ├── javascripts/            # KaTeX 渲染、图片灯箱缩放与交互式信号脚本
│   ├── 00-foundations/         # 电子与信号基础（电路分析 / 模电 / 数电 / 信号与系统）
│   ├── 01-embedded-c/          # 嵌入式 C 核心专题笔记
│   ├── 02-mcu/                 # 单片机平台（51 / STM32 / ESP32 / RTOS / Embedded Linux）
│   ├── 02-peripherals/         # 外设驱动与通信总线时序分析
│   ├── 03-project/             # 综合项目设计与复盘
│   └── troubleshooting/        # 问题排查与踩坑日志
├── firmware/                   # 单片机固件源码与模块化 C 驱动
├── hardware/                   # 引脚分配表、原理图、仿真与 BOM 物料清单
├── host_tools/                 # Python 串口上位机、数据分析与信号仿真脚本
├── mkdocs.yml                  # MkDocs + Material 站点配置
├── requirements.txt            # 文档站构建依赖
├── LICENSE                     # MIT 开源协议
└── README.md                   # 仓库主页
```

</details>

---

## 🚀 本地预览与构建

如果你想在本地启动热重载文档站或离线查阅：

```bash
# 1. 克隆仓库
git clone https://github.com/mortal-dragon-king/embedded-development.git
cd embedded-development

# 2. 创建虚拟环境并安装依赖
python -m venv .venv
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
# Linux / macOS:      source .venv/bin/activate
pip install -r requirements.txt

# 3. 启动本地热重载预览（默认 http://127.0.0.1:8000）
mkdocs serve

# 4. 严格模式构建校验
mkdocs build --strict
```

---

## 📄 开源协议与交流

- 本仓库中的**代码、脚本与站点配置**采用 [MIT License](./LICENSE) 开源。
- 本仓库中的**原创学习笔记与整理文档**采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)（署名-非商业性使用-相同方式共享）协议，仅供学习交流，教材原图版权归原出版社与作者所有。
- 如果这份知识库对你的复习或嵌入式开发有帮助，欢迎点亮右上角的 **⭐ Star**，也欢迎通过 [Issues](https://github.com/mortal-dragon-king/embedded-development/issues) 反馈勘误或交流建议！
