# 信号与线性系统（Signals & Linear Systems）

本目录用于存放信号与线性系统课程笔记、时域/频域/复频域变换推导、滤波器频响分析以及结合 Python (`NumPy` / `SciPy`) 的数值仿真记录。新增笔记请放入 `docs/00-foundations/signals-and-systems/`。

## 知识模块索引

| 模块 | 核心主题 | 笔记链接 |
| :--- | :--- | :--- |
| **信号与 LTI 系统** | 冲激/阶跃信号、线性与时不变性、冲激响应与卷积积分/卷积和 | *待补充* |
| **傅里叶分析** | 傅里叶级数（FS）、连续/离散时间傅里叶变换（CTFT / DTFT）、DFT 与 FFT | *待补充* |
| **拉普拉斯变换** | 收敛域（ROC）、系统函数 $H(s)$、零极点分布与因果/稳定性判据 | *待补充* |
| **Z 变换与离散系统** | 采样定理（Nyquist）、$H(z)$、FIR / IIR 数字滤波器基础 | *待补充* |

## 核心变换公式速查

- **连续时间傅里叶变换（CTFT）**：

$$
X(j\omega) = \int_{-\infty}^{+\infty} x(t)\,e^{-j\omega t}\,\mathrm{d}t
$$

- **双边拉普拉斯变换与 Z 变换**：

$$
X(s) = \int_{-\infty}^{+\infty} x(t)\,e^{-st}\,\mathrm{d}t, \qquad X(z) = \sum_{n=-\infty}^{+\infty} x[n]\,z^{-n}
$$
