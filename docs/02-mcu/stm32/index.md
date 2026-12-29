# STM32 系列（ARM Cortex-M）

本目录用于存放 STM32（F1 / F4 / G4 / H7 等系列）的架构原理、CubeMX 工程配置、HAL / LL / 寄存器开发以及底层机制解析笔记。新增笔记请放入 `docs/02-mcu/stm32/`。

## 笔记索引

| 分类 | 核心主题 | 文档链接 |
| :--- | :--- | :--- |
| **内核与启动** | Cortex-M 寄存器组、启动文件 `startup_*.s`、链接脚本 `.ld`、内存映射 | *待补充* |
| **时钟与中断** | RCC 时钟树（HSE/PLL/APB1/APB2）、NVIC 抢占与响应优先级、SysTick | *待补充* |
| **外设与 DMA** | GPIO/AFIO、高级/通用定时器、UART 空闲中断 + DMA、ADC 多通道扫描 | *待补充* |
| **调试与优化** | SWD/JTAG、RTT/ITM 日志、HardFault 栈回溯、低功耗模式（Sleep/Stop/Standby） | *待补充* |
