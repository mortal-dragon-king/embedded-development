# 数字电子技术（Digital Electronics）

本目录用于存放数字逻辑、组合与时序电路、状态机综合以及数模转换相关学习笔记。新增笔记请放入 `docs/00-foundations/digital-electronics/`。

## 知识模块索引

| 模块 | 核心主题 | 笔记链接 |
| :--- | :--- | :--- |
| **数制与逻辑代数** | 补码、格雷码、布尔恒等式、德摩根定律、卡诺图化简 | *待补充* |
| **逻辑门与电气特性** | CMOS / TTL 电平标准、扇出系数、传输延迟、开漏/三态输出 | *待补充* |
| **组合逻辑电路** | 译码器、编码器、数据选择器（MUX）、加法器与竞争冒险 | *待补充* |
| **触发器与时序电路** | SR / D / JK 触发器、建立/保持时间、计数器、移位寄存器、Mealy / Moore 状态机 | *待补充* |
| **模数转换与存储** | SAR / Sigma-Delta ADC、R-2R DAC、SRAM / Flash / EEPROM 原理 | *待补充* |

## 常用公式速查

- **德摩根定律（De Morgan's Laws）**：

$$
\overline{A \cdot B} = \overline{A} + \overline{B}, \qquad \overline{A + B} = \overline{A} \cdot \overline{B}
$$

- **$N$ 位 ADC 分辨率（量化步进 LSB）**：

$$
\text{LSB} = \frac{V_{\text{ref}}}{2^N}
$$
