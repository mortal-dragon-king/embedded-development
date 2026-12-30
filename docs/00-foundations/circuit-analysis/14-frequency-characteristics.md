# 第 14 章 正弦交流电路的频率特性

!!! abstract "本章定位与核心脉络"
    前文正弦稳态分析聚焦于**固定频率 $\omega$** 下的稳态响应，而本章将频率 $\omega$ 视为自变量，系统研究线性时不变电路的响应随激励频率变化的规律——即**频率特性（频率响应）**。它是无线电选频调谐、模拟滤波器设计、通信带宽分析及第 15 章 $s$ 域零极点分析的直接桥梁。

    **知识演进主线**：网络函数 $H(\mathrm{j}\omega)$（分类与幅频/相频/波特图表示）$\rightarrow$ RLC 串联与并联谐振（谐振条件、特性阻抗、品质因数 $Q$、通频带 $BW$ 与选择性）$\rightarrow$ 基本滤波器电路（一阶低通/高通、二阶带通/带阻、全通滤波器）。

    *注：本地《电路分析（第 2 版）》PDF 缺失原书 p.346（14.1.1 网络函数的定义），本笔记已按标准电路教材体系对其进行无缝补全，并与 `ch14.txt` 中的 14.1.2–14.3 正文内容保持完全一致的符号与逻辑衔接。*

---

## 14.1 网络函数

### 14.1.1 网络函数的定义

在线性时不变（LTI）、无独立源（或仅含单一正弦激励）的电路中，正弦稳态下**响应相量 $\dot{R}(\mathrm{j}\omega)$ 与激励相量 $\dot{E}_S(\mathrm{j}\omega)$ 之比**定义为电路的**网络函数（Network Function）**：

$$
H(\mathrm{j}\omega) = \frac{\dot{R}(\mathrm{j}\omega)}{\dot{E}_S(\mathrm{j}\omega)}
$$

- **固有属性**：$H(\mathrm{j}\omega)$ 是角频率 $\omega$ 的有理复函数，**仅取决于电路拓扑、元件参数及指定的输入/输出端口**，与激励信号的幅值和初相无关。
- **叠加前提**：若电路含多个独立源，求针对某一激励的网络函数时，其余独立源应置零（电压源短路、电流源开路），受控源保留。

### 14.1.2 网络函数的分类

依据激励与响应是否位于同一端口，网络函数分为**驱动点（策动点）网络函数**（2 类）与**转移（传输）网络函数**（4 类），共六类：

| 大类 | 名称 | 定义式 | 端口关系 | 量纲 |
| :--- | :--- | :--- | :--- | :---: |
| **驱动点函数** | 驱动点阻抗 | $H(\mathrm{j}\omega) = Z_{11}(\mathrm{j}\omega) = \dfrac{\dot{U}_1(\mathrm{j}\omega)}{\dot{I}_1(\mathrm{j}\omega)}$ | 激励与响应在**同一端口** | $\Omega$ |
| **驱动点函数** | 驱动点导纳 | $H(\mathrm{j}\omega) = Y_{11}(\mathrm{j}\omega) = \dfrac{\dot{I}_1(\mathrm{j}\omega)}{\dot{U}_1(\mathrm{j}\omega)}$ | 激励与响应在**同一端口** | $\mathrm{S}$ |
| **转移函数** | 转移阻抗 | $H(\mathrm{j}\omega) = Z_{21}(\mathrm{j}\omega) = \dfrac{\dot{U}_2(\mathrm{j}\omega)}{\dot{I}_1(\mathrm{j}\omega)}$ | 激励与响应在**不同端口** | $\Omega$ |
| **转移函数** | 转移导纳 | $H(\mathrm{j}\omega) = Y_{21}(\mathrm{j}\omega) = \dfrac{\dot{I}_2(\mathrm{j}\omega)}{\dot{U}_1(\mathrm{j}\omega)}$ | 激励与响应在**不同端口** | $\mathrm{S}$ |
| **转移函数** | 转移电压比 | $H_U(\mathrm{j}\omega) = \dfrac{\dot{U}_2(\mathrm{j}\omega)}{\dot{U}_1(\mathrm{j}\omega)}$ | 激励与响应在**不同端口** | 无量纲 |
| **转移函数** | 转移电流比 | $H_I(\mathrm{j}\omega) = \dfrac{\dot{I}_2(\mathrm{j}\omega)}{\dot{I}_1(\mathrm{j}\omega)}$ | 激励与响应在**不同端口** | 无量纲 |

### 14.1.3 频率特性与波特图分贝表示

将复函数 $H(\mathrm{j}\omega)$ 写成极坐标形式：

$$
H(\mathrm{j}\omega) = \lvert H(\mathrm{j}\omega)\rvert\,\mathrm{e}^{\mathrm{j}\theta(\mathrm{j}\omega)} = \lvert H(\mathrm{j}\omega)\rvert \angle \theta(\mathrm{j}\omega)
$$

1. **幅频特性与相频特性**：
   - **幅频特性 $\lvert H(\mathrm{j}\omega)\rvert$**：表征不同频率信号经过电路后的幅度放大或衰减倍数；
   - **相频特性 $\theta(\mathrm{j}\omega)$**：表征响应相对激励的相位超前（$> 0$）或滞后（$< 0$）角度。
2. **波特图（Bode Plot）与分贝（dB）表示**：
   工程中常将横轴取对数频率坐标（$\lg\omega$ 或 $\lg f$），纵轴将幅频特性转化为**对数幅频增益（单位：分贝 $\mathrm{dB}$）**，从而将乘除化为加减、将曲线近似为渐近折线：

$$
L(\omega) = 20\lg\lvert H(\mathrm{j}\omega)\rvert \quad (\text{dB})
$$

   - **核心换算刻度**：
     - $\lvert H\rvert = 1 \iff 0\text{ dB}$；$\lvert H\rvert = 10 \iff +20\text{ dB}$；$\lvert H\rvert = 0.1 \iff -20\text{ dB}$；
     - **$-3\text{ dB}$ 点（半功率点）**：$\lvert H\rvert = \dfrac{1}{\sqrt{2}} \approx 0.707 \iff 20\lg(1/\sqrt{2}) \approx -3.01\text{ dB}$，此时输出功率降至通带最大功率的一半（$P \propto \lvert H\rvert^2$）；
     - **一阶滚降斜率**：每十倍频程变化 $\pm 20\text{ dB/dec}$（等价于每倍频程 $\pm 6\text{ dB/oct}$）；$n$ 阶环节阻带斜率为 $\pm 20n\text{ dB/dec}$。
3. **其他表示法简介**：极坐标图（奈奎斯特图，以 $\omega$ 为参变量在复平面绘轨迹）、对数幅相图（尼柯尔斯图）及复频域零极点分布图（见第 15 章）。

---

## 14.2 谐振电路的频率特性

含电感与电容的电路在特定频率下呈现**端口纯阻性（电压与电流同相，无功功率对外互消）**的现象称为**谐振**。计及信号源内阻、负载电阻及元件损耗电阻后，合并等效为标准的 **RLC 串联**与 **RLC 并联**两种基本模型。

<figure class="ed-figure" markdown="span">
  ![图 14-1 教材原图：串联谐振与并联谐振基本模型及实际电感线圈并联谐振等效电路](../../assets/circuits/ch14/ct14-01-resonance-models.png)
  <figcaption>图 14-1 教材原图：串/并联谐振电路演化模型（上、中）及实际电感线圈并联谐振等效转换（下）（《电路分析》第 2 版）</figcaption>
</figure>

### 14.2.1 RLC 串联谐振电路

<figure class="ed-figure" markdown="span">
  ![图 14-2 教材原图：RLC 串联谐振电路电流幅频/相频特性曲线与通频带示意图](../../assets/circuits/ch14/ct14-02-series-res-curves.png)
  <figcaption>图 14-2 教材原图：RLC 串联谐振电流幅频/相频特性曲线（左）及半功率点通频带示意图（右）（《电路分析》第 2 版）</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 14-3 RLC 串联谐振归一化选频曲线（不同品质因数 Q 与 -3 dB 带宽 BW）](../../assets/circuits/fig14-rlc-resonance.svg)
  <figcaption>图 14-3 RLC 串联谐振归一化选频曲线（不同品质因数 Q 与 -3 dB 带宽 BW）</figcaption>
</figure>

串联回路复阻抗 $Z(\mathrm{j}\omega) = R + \mathrm{j}\left(\omega L - \dfrac{1}{\omega C}\right)$，激励 $\dot{U}_S = U_S\angle 0^\circ$，电流 $\dot{I} = \dot{U}_S / Z(\mathrm{j}\omega)$。

1. **谐振条件与基本特征**：
   - 令电抗 $\omega_0 L - \dfrac{1}{\omega_0 C} = 0$，得**谐振角频率**与**谐振频率**：

$$
\omega_0 = \frac{1}{\sqrt{LC}}, \qquad f_0 = \frac{1}{2\pi\sqrt{LC}}
$$

   - 谐振时阻抗模最小（$Z_0 = R$），电流最大（$I_0 = U_S/R$）且与电压同相（$\theta_i = 0$）；
   - **电压谐振与电磁振荡**：$\dot{U}_R = \dot{U}_S$，$\dot{U}_L + \dot{U}_C = 0$，LC 串联支路对外相当于**短路**，且瞬时功率满足 $p_L + p_C = 0$，能量仅在电感磁场与电容电场之间往复交换，不与外电源交换无功。
2. **特性阻抗 $\rho$ 与品质因数 $Q$**：
   - **特性阻抗**：谐振时的感抗或容抗，仅由 $L, C$ 决定（单位 $\Omega$）：

$$
\rho = \omega_0 L = \frac{1}{\omega_0 C} = \sqrt{\frac{L}{C}}
$$

   - **品质因数 $Q$**：定义为谐振时电路总储能与每周期耗能之比的 $2\pi$ 倍：

$$
Q = 2\pi\,\frac{W_L + W_C}{P_R T_0} = \frac{\rho}{R} = \frac{\omega_0 L}{R} = \frac{1}{\omega_0 R C} = \frac{1}{R}\sqrt{\frac{L}{C}}
$$

   - **高电压倍增**：谐振时 $\dot{U}_L = \mathrm{j}Q\dot{U}_S$，$\dot{U}_C = -\mathrm{j}Q\dot{U}_S$。当 $Q \gg 1$ 时，$L, C$ 上会出现远高于电源电压的过电压（工程中高压设备须防范绝缘击穿）。
3. **相对抑制比、通频带 $BW$ 与选择性**：
   令归一化频率 $\eta = \omega/\omega_0$，则电流相对抑制比（谐振曲线）为：

$$
\frac{I(\omega)}{I(\omega_0)} = \frac{1}{\sqrt{1 + Q^2\left(\dfrac{\omega}{\omega_0} - \dfrac{\omega_0}{\omega}\right)^2}} = \frac{1}{\sqrt{1 + Q^2\left(\eta - \dfrac{1}{\eta}\right)^2}}
$$

   令 $I(\omega)/I(\omega_0) = 1/\sqrt{2}$（即 $-3\text{ dB}$ 半功率点），得 $Q(\eta - 1/\eta) = \pm 1$，解得下、上半功率点频率 $\omega_1, \omega_2$ 及**绝对通频带 $BW$（教材亦记为 $B$）**：

$$
\omega_{1,2} = \omega_0\left(\sqrt{1 + \frac{1}{4Q^2}} \mp \frac{1}{2Q}\right), \qquad \omega_1\omega_2 = \omega_0^2
$$

$$
BW = \omega_2 - \omega_1 = \frac{\omega_0}{Q} = \frac{R}{L}, \qquad \frac{BW}{\omega_0} = \frac{1}{Q} \quad (\text{相对通频带})
$$

??? note "教材公式推导：串联谐振品质因数 $Q$ 的能量定义与通频带 $BW = \omega_0/Q$ 严格代数证明"
    1. **品质因数 $Q$ 的能量推导**：谐振时回路电流 $i(t) = \sqrt{2}I_0\cos\omega_0 t$，电容电压滞后电流 $90^\circ$：$u_C(t) = \sqrt{2}\dfrac{I_0}{\omega_0 C}\sin\omega_0 t$。任一时刻电感与电容总储能为：

    $$
    W(t) = \frac{1}{2}L i^2(t) + \frac{1}{2}C u_C^2(t) = L I_0^2\cos^2\omega_0 t + \frac{I_0^2}{\omega_0^2 C}\sin^2\omega_0 t
    $$

    因谐振满足 $\omega_0^2 LC = 1 \implies \dfrac{1}{\omega_0^2 C} = L$，故任一时刻总储能恒为常数 $W = L I_0^2$（电感磁场与电容电场完美等幅互补振荡）。一个周期 $T_0 = 2\pi/\omega_0$ 内电阻耗能 $W_R = P_R T_0 = I_0^2 R\cdot\dfrac{2\pi}{\omega_0}$，代入品质因数定义：

    $$
    Q = 2\pi\frac{W}{W_R} = 2\pi\cdot\frac{L I_0^2}{I_0^2 R\,(2\pi/\omega_0)} = \frac{\omega_0 L}{R} = \frac{1}{\omega_0 RC} = \frac{1}{R}\sqrt{\frac{L}{C}}
    $$

    2. **归一化相对抑制比与半功率点通频带推导**：将串联复阻抗提取 $R$ 并代入 $Q = \dfrac{\omega_0 L}{R} = \dfrac{1}{\omega_0 RC}$：

    $$
    Z(\mathrm{j}\omega) = R\left[1 + \mathrm{j}\left(\frac{\omega L}{R} - \frac{1}{\omega RC}\right)\right] = R\left[1 + \mathrm{j}Q\left(\frac{\omega}{\omega_0} - \frac{\omega_0}{\omega}\right)\right]
    $$

    令 $\dfrac{I(\omega)}{I(\omega_0)} = \dfrac{R}{|Z(\mathrm{j}\omega)|} = \dfrac{1}{\sqrt{2}}$，两边平方并开方得：

    $$
    Q\left(\frac{\omega}{\omega_0} - \frac{\omega_0}{\omega}\right) = \pm 1 \implies \omega^2 \mp \frac{\omega_0}{Q}\omega - \omega_0^2 = 0
    $$

    取正根：对应减号（$\omega_2 > \omega_0$）与加号（$\omega_1 < \omega_0$）分别为：

    $$
    \omega_2 = \frac{\omega_0}{2Q} + \sqrt{\left(\frac{\omega_0}{2Q}\right)^2 + \omega_0^2}, \qquad \omega_1 = -\frac{\omega_0}{2Q} + \sqrt{\left(\frac{\omega_0}{2Q}\right)^2 + \omega_0^2}
    $$

    直接相减与相乘，立得精确关系：

    $$
    BW = \omega_2 - \omega_1 = \frac{\omega_0}{Q} = \frac{R}{L}, \qquad \omega_1\omega_2 = \left[\left(\frac{\omega_0}{2Q}\right)^2 + \omega_0^2\right] - \left(\frac{\omega_0}{2Q}\right)^2 = \omega_0^2
    $$

   - **选择性与通频带的矛盾**：**$Q$ 越大，谐振曲线越尖锐，通频带 $BW$ 越窄，选频选择性越好**；但过窄的通频带会截断宽带信号的边带分量导致失真，工程设计需折中选取 $Q$。
4. **$U_L(\omega)$ 与 $U_C(\omega)$ 的频率特性**：
   - $\omega = 0$ 时 $U_L(0) = 0, U_C(0) = U_S$；$\omega = \omega_0$ 时 $U_L(\omega_0) = U_C(\omega_0) = QU_S$；$\omega \to \infty$ 时 $U_L \to U_S, U_C \to 0$。
   - 当 $Q > 1/\sqrt{2}$ 时，两者均出现大于 $QU_S$ 的**相等峰值**，但**峰值频率不在 $\omega_0$ 处**：$U_C(\omega)$ 峰值偏左（$\omega_{C,\max} = \omega_0\sqrt{1 - 1/(2Q^2)} < \omega_0$），$U_L(\omega)$ 峰值偏右（$\omega_{L,\max} = \omega_0 / \sqrt{1 - 1/(2Q^2)} > \omega_0$）；$Q$ 越大，两峰值越逼近 $\omega_0$。

### 14.2.2 RLC 并联谐振电路与实际线圈并联谐振

1. **理想 RLC（G-L-C）并联谐振**：
   由对偶原理，复导纳 $Y(\mathrm{j}\omega) = G + \mathrm{j}\left(\omega C - \dfrac{1}{\omega L}\right)$（$G = 1/R$），激励为电流源 $\dot{I}_S$。
   - **谐振频率**：$\omega_0 = \dfrac{1}{\sqrt{LC}}$；谐振时导纳最小（$Y_0 = G$）、阻抗最大（$Z_0 = R$），端电压最大 $U_0 = I_S/G = I_S R$。
   - **特性导纳 $\gamma$ 与品质因数 $Q_{\text{并}}$**：

$$
\gamma = \omega_0 C = \frac{1}{\omega_0 L} = \sqrt{\frac{C}{L}} = \frac{1}{\rho}, \qquad Q_{\text{并}} = \frac{\gamma}{G} = \frac{\omega_0 C}{G} = \frac{1}{\omega_0 L G} = R\sqrt{\frac{C}{L}}
$$

   - **对偶关系**：相同的 $R, L, C$ 元件分别串、并联时，满足 $Q_{\text{并}} = 1/Q_{\text{串}}$；并联谐振时 $\dot{I}_C = \mathrm{j}Q\dot{I}_S$，$\dot{I}_L = -\mathrm{j}Q\dot{I}_S$（$\dot{I}_L + \dot{I}_C = 0$，称**电流谐振**），LC 并联支路对外相当于**开路**；通频带 $BW = \dfrac{\omega_0}{Q} = \dfrac{G}{C} = \dfrac{1}{RC}$。
2. **工程常见结构：实际电感线圈（$R, L$ 串联）与电容 $C$ 并联谐振**：
   总导纳为：

$$
Y(\mathrm{j}\omega) = \frac{1}{R + \mathrm{j}\omega L} + \mathrm{j}\omega C = \frac{R}{R^2 + (\omega L)^2} + \mathrm{j}\left[\omega C - \frac{\omega L}{R^2 + (\omega L)^2}\right]
$$

   - **精确谐振条件**（令 $\operatorname{Im}[Y] = 0$）：当且仅当 $R < \sqrt{L/C}$ 时可发生谐振，谐振角频率与等效纯阻为：

$$
\omega_0 = \sqrt{\frac{1}{LC} - \left(\frac{R}{L}\right)^2}, \qquad R_{\text{eq}} = \frac{1}{G_{\text{eq}}} = \frac{R^2 + (\omega_0 L)^2}{R} = \frac{L}{RC}
$$

??? note "教材公式推导：实际电感线圈并联谐振 $\omega_0$ 与等效电阻 $R_{\text{eq}} = L/(RC)$ 证明"
    如图 14-1（下）所示，将 $R, L$ 串联支路阻抗 $R + \mathrm{j}\omega L$ 取倒数有理化后与电容导纳 $\mathrm{j}\omega C$ 相加：

    $$
    Y(\mathrm{j}\omega) = \frac{R - \mathrm{j}\omega L}{R^2 + (\omega L)^2} + \mathrm{j}\omega C = \frac{R}{R^2 + (\omega L)^2} + \mathrm{j}\left[\omega C - \frac{\omega L}{R^2 + (\omega L)^2}\right]
    $$

    令虚部电纳为零（$\omega_0 > 0$）：

    $$
    \omega_0 C = \frac{\omega_0 L}{R^2 + (\omega_0 L)^2} \implies R^2 + (\omega_0 L)^2 = \frac{L}{C}
    $$

    由此立即解出两项精确结论：
    1. 移项解 $\omega_0$：$(\omega_0 L)^2 = \dfrac{L}{C} - R^2 \implies \omega_0 = \sqrt{\dfrac{1}{LC} - \left(\dfrac{R}{L}\right)^2}$（要求 $R < \sqrt{L/C}$ 才有实数谐振频率）；
    2. 代回导纳实部求谐振等效电阻：

    $$
    R_{\text{eq}} = \frac{1}{G(\omega_0)} = \frac{R^2 + (\omega_0 L)^2}{R} = \frac{L/C}{R} = \frac{L}{RC}
    $$

    且线圈等效并联电感 $L_{\text{eq}} = \dfrac{R^2 + (\omega_0 L)^2}{\omega_0^2 L} = L\left(1 + \dfrac{1}{Q^2}\right)$；当高 $Q$（$Q = \omega_0 L/R \gg 1$）时，$L_{\text{eq}} \approx L$、$R_{\text{eq}} = R(1 + Q^2) \approx Q^2 R$。

   - **高 $Q$ 近似**（实际线圈通常满足 $Q = \omega_0 L / R \gg 1$，如 $Q \ge 10$）：$\omega_0 \approx \dfrac{1}{\sqrt{LC}}$，$R_{\text{eq}} \approx Q^2 R = \dfrac{L}{RC}$，$Q \approx \dfrac{\omega_0 L}{R} = \dfrac{R_{\text{eq}}}{\omega_0 L}$。若再外并负载电阻 $R_L$，总等效电阻变为 $R'_{\text{eq}} = R_{\text{eq}} \parallel R_L$，有载品质因数下降为 $Q' = R'_{\text{eq}}/(\omega_0 L)$。

### RLC 串联谐振与并联谐振核心特性对比表

| 对比维度 | RLC 串联谐振（电压源 $\dot{U}_S$ 激励） | 理想 RLC 并联谐振（电流源 $\dot{I}_S$ 激励） |
| :--- | :--- | :--- |
| **谐振角频率 $\omega_0$** | $\omega_0 = \dfrac{1}{\sqrt{LC}}$ | $\omega_0 = \dfrac{1}{\sqrt{LC}}$（实际线圈并联略低于此值） |
| **端口阻抗 / 导纳极值** | $\lvert Z\rvert_{\min} = R$（纯阻最小），$I_{\max} = U_S/R$ | $\lvert Y\rvert_{\min} = G$（阻抗最大 $R$），$U_{\max} = I_S R$ |
| **LC 组合对外等效** | 等效**短路**（$\dot{U}_L + \dot{U}_C = 0$） | 等效**开路**（$\dot{I}_L + \dot{I}_C = 0$） |
| **谐振别称与倍增关系** | **电压谐振**：$\dot{U}_L = -\dot{U}_C = \mathrm{j}Q\dot{U}_S$ | **电流谐振**：$\dot{I}_C = -\dot{I}_L = \mathrm{j}Q\dot{I}_S$ |
| **特性阻抗 / 特性导纳** | $\rho = \sqrt{L/C} = \omega_0 L = 1/(\omega_0 C)$ | $\gamma = \sqrt{C/L} = \omega_0 C = 1/(\omega_0 L) = 1/\rho$ |
| **品质因数 $Q$** | $Q = \dfrac{\rho}{R} = \dfrac{\omega_0 L}{R} = \dfrac{1}{\omega_0 RC} = \dfrac{1}{R}\sqrt{\dfrac{L}{C}}$ | $Q = \dfrac{\gamma}{G} = \dfrac{\omega_0 C}{G} = \dfrac{1}{\omega_0 LG} = R\sqrt{\dfrac{C}{L}}$ |
| **通频带 $BW$（$-3\text{ dB}$）** | $BW = \omega_2 - \omega_1 = \dfrac{\omega_0}{Q} = \dfrac{R}{L}$ | $BW = \omega_2 - \omega_1 = \dfrac{\omega_0}{Q} = \dfrac{G}{C} = \dfrac{1}{RC}$ |
| **选择性规律** | $R$ 越小 $\Rightarrow Q$ 越大 $\Rightarrow BW$ 越窄，选择性越好 | $R$ 越大（$G$ 越小）$\Rightarrow Q$ 越大 $\Rightarrow BW$ 越窄，选择性越好 |
| **失谐时的端口性质** | $\omega < \omega_0$ 呈**容性**；$\omega > \omega_0$ 呈**感性** | $\omega < \omega_0$ 呈**感性**；$\omega > \omega_0$ 呈**容性** |

---

## 14.3 基本滤波器电路及其频率特性

**滤波器**利用电抗元件阻抗随频率变化的特性，使有用频段（**通带**）顺利通过、抑制无用频段（**阻带**）。仅由 $R, L, C$ 构成者为**无源滤波器**（通带增益 $\le 1$，无需供电但带载能力受负载影响）；引入运放、晶体管者为**有源滤波器**（可提供增益与隔离，免用笨重电感）。通带与阻带的分界点取幅频特性下降至最大值的 $1/\sqrt{2}$（**$-3\text{ dB}$**）处的**截止频率 $\omega_c$**（教材亦记为 $\omega_H$）。

### 14.3.1 一阶低通与高通滤波器（RC / RL）

<figure class="ed-figure" markdown="span">
  ![图 14-4 一阶 RC 低通与高通滤波器精确波特图（幅频与相频特性）](../../assets/circuits/fig14-bode-filters.svg)
  <figcaption>图 14-4 一阶 RC 低通与高通滤波器精确波特图（幅频与相频特性）</figcaption>
</figure>

- **低通滤波器（LPF）**：让 $\omega < \omega_c$ 的低频通过、衰减高频。RC 低通取**电容电压**输出（高频电容趋于短路），RL 低通取**电阻电压**输出（高频电感趋于开路）。
- **高通滤波器（HPF）**：让 $\omega > \omega_c$ 的高频通过、阻断直流与低频。RC 高通取**电阻电压**输出（低频电容趋于开路），RL 高通取**电感电压**输出（低频电感趋于短路）。

??? note "教材公式推导：一阶 RC 低通/高通与文氏电桥网络函数及 $-3\text{ dB}$ 截止频率推导"
    1. **一阶 RC 低通（取电容电压 $\dot{U}_2 = \dot{U}_C$）**：由复阻抗分压公式，令 $\omega_c = \dfrac{1}{RC}$：

    $$
    H_{\text{LP}}(\mathrm{j}\omega) = \frac{\dot{U}_2}{\dot{U}_1} = \frac{\dfrac{1}{\mathrm{j}\omega C}}{R + \dfrac{1}{\mathrm{j}\omega C}} = \frac{1}{1 + \mathrm{j}\omega RC} = \frac{1}{1 + \mathrm{j}(\omega/\omega_c)}
    $$

    其幅频 $|H_{\text{LP}}| = \dfrac{1}{\sqrt{1 + (\omega/\omega_c)^2}}$，令 $|H_{\text{LP}}| = \dfrac{1}{\sqrt{2}}$ 得 $\omega/\omega_c = 1 \implies \omega = \omega_c = \dfrac{1}{RC}$，此时相移 $\theta(\omega_c) = -\arctan 1 = -45^\circ$。

    2. **一阶 RC 高通（取电阻电压 $\dot{U}_2 = \dot{U}_R$）**：

    $$
    H_{\text{HP}}(\mathrm{j}\omega) = \frac{R}{R + \dfrac{1}{\mathrm{j}\omega C}} = \frac{1}{1 + \dfrac{1}{\mathrm{j}\omega RC}} = \frac{1}{1 - \mathrm{j}(\omega_c/\omega)}
    $$

    3. **文氏电桥选频网络**：上臂串联 $Z_1 = R + \dfrac{1}{\mathrm{j}\omega C}$，下臂并联 $Z_2 = R \parallel \dfrac{1}{\mathrm{j}\omega C} = \dfrac{R}{1 + \mathrm{j}\omega RC}$，分压得：

    $$
    H_{\text{Wien}}(\mathrm{j}\omega) = \frac{Z_2}{Z_1 + Z_2} = \frac{1}{1 + \dfrac{Z_1}{Z_2}} = \frac{1}{1 + \left(R + \dfrac{1}{\mathrm{j}\omega C}\right)\left(\dfrac{1}{R} + \mathrm{j}\omega C\right)} = \frac{1}{3 + \mathrm{j}\!\left(\omega RC - \dfrac{1}{\omega RC}\right)}
    $$

    显然当 $\omega_0 = \dfrac{1}{RC}$ 时虚部为零，幅值达极大值 $\dfrac{1}{3}$ 且输出与输入同相（$\theta = 0^\circ$）。

### 14.3.2 带通滤波器（RLC 与文氏电桥）

1. **RLC 串联 / 并联带通滤波器（BPF）**：
   - **RLC 串联带通**：以总电流（转移导纳 $H = \dot{I}/\dot{U}_S$）或**电阻端电压**（转移电压比 $H_U = \dot{U}_R/\dot{U}_S = \dfrac{1}{1 + \mathrm{j}Q(\omega/\omega_0 - \omega_0/\omega)}$）作输出，中心频率 $\omega_0 = 1/\sqrt{LC}$，通频带 $BW = \omega_2 - \omega_1 = \omega_0/Q$。
   - **RLC 并联带通**：电流源激励下取端电压（转移阻抗 $H = \dot{U}/\dot{I}_S$），$\omega_0$ 附近电压最大，两侧频率被电感（低频短路）和电容（高频短路）旁路。
2. **文氏电桥（Wien Bridge）选频网络**：
   由串联 $RC$ 与并联 $RC$ 分压构成，其转移电压比为：

$$
H(\mathrm{j}\omega) = \frac{\dot{U}_2}{\dot{U}_1} = \frac{1}{3 + \mathrm{j}\left(\omega RC - \dfrac{1}{\omega RC}\right)}
$$

   在 $\omega_0 = 1/(RC)$ 处取得最大幅值 $\lvert H(\mathrm{j}\omega_0)\rvert = 1/3$ 且相移 $\theta(\omega_0) = 0^\circ$（常与同相放大倍数 $\ge 3$ 的运放配合构成正弦波振荡器）。
3. **高低通级联法**：将截止频率满足 $f_{c,\text{LP}} > f_{c,\text{HP}}$ 的低通与高通滤波器级联（需注意级间缓冲隔离），通带为 $f_{c,\text{HP}} < f < f_{c,\text{LP}}$。

### 14.3.3 带阻、谐振陷波与全通滤波器简介

<figure class="ed-figure" markdown="span">
  ![图 14-5 教材原图：无源低通、高通、截止（陷波）与选频滤波器电路汇总](../../assets/circuits/ch14/ct14-03-filters-summary.png)
  <figcaption>图 14-5 教材原图：多种无源低通（上）、高通（中）及谐振截止/选频滤波器典型拓扑（下）（《电路分析》第 2 版）</figcaption>
</figure>

- **带阻滤波器（BSF / 陷波器）**：抑制特定频段 $\omega_1 < \omega < \omega_2$，可通过将低通与高通滤波器**并联**（满足 $f_{c,\text{LP}} < f_{c,\text{HP}}$）实现，或在 RLC 串联电路中取 **LC 串联支路电压**作为输出（在 $\omega_0 = 1/\sqrt{LC}$ 处幅值降为零）。
- **谐振截止与选频滤波器**：利用 LC 串联谐振短路、LC 并联谐振开路的特性——将串联 LC 支路**并联**于输出端（或并联 LC 支路**串联**于主路）构成**截止（陷波）滤波器**，精确滤除某次谐波 $\omega_k = 1/\sqrt{LC}$；反之则构成**选频滤波器**，令该次谐波无衰减通过。
- **全通滤波器（APF，移相网络）**：在全频段 $0 \le \omega < \infty$ 内**幅频特性恒为常数**，仅改变信号相位的网络。典型一阶全通网络函数为：

$$
H(\mathrm{j}\omega) = \frac{1 - \mathrm{j}\omega RC}{1 + \mathrm{j}\omega RC} \implies \lvert H(\mathrm{j}\omega)\rvert \equiv 1, \qquad \theta(\omega) = -2\arctan(\omega RC) \in (0^\circ, -180^\circ)
$$

  （在 $\omega = 1/(RC)$ 处相移为 $-90^\circ$，工程中广泛用于相位均衡、群延时补偿及移相器设计。）

### 常用基本滤波器特性汇总表

| 滤波器类型 | 典型电路实现 | 网络函数 $H(\mathrm{j}\omega)$ | 幅频特性 $\lvert H(\mathrm{j}\omega)\rvert$ | 相频特性 $\theta(\omega)$ | 截止 / 中心频率 |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **一阶低通（LPF）** | RC（取 $u_C$）/ RL（取 $u_R$） | $\dfrac{1}{1 + \mathrm{j}(\omega/\omega_c)}$ | $\dfrac{1}{\sqrt{1 + (\omega/\omega_c)^2}}$ | $-\arctan(\omega/\omega_c)$ | $\omega_c = \dfrac{1}{RC}$ 或 $\dfrac{R}{L}$ |
| **一阶高通（HPF）** | RC（取 $u_R$）/ RL（取 $u_L$） | $\dfrac{1}{1 + \omega_c/(\mathrm{j}\omega)}$ | $\dfrac{1}{\sqrt{1 + (\omega_c/\omega)^2}}$ | $+\arctan(\omega_c/\omega)$ | $\omega_c = \dfrac{1}{RC}$ 或 $\dfrac{R}{L}$ |
| **RLC 串联带通（BPF）** | 串联 RLC（取 $\dot{U}_R/\dot{U}_S$） | $\dfrac{1}{1 + \mathrm{j}Q(\eta - 1/\eta)}$ | $\dfrac{1}{\sqrt{1 + Q^2(\eta - 1/\eta)^2}}$ | $-\arctan\!\left[Q(\eta - 1/\eta)\right]$ | $\omega_0 = \dfrac{1}{\sqrt{LC}}$ |
| **RLC 串联带阻（BSF）** | 串联 RLC（取 $\dot{U}_{LC}/\dot{U}_S$） | $\dfrac{\mathrm{j}Q(\eta - 1/\eta)}{1 + \mathrm{j}Q(\eta - 1/\eta)}$ | $\dfrac{\lvert Q(\eta - 1/\eta)\rvert}{\sqrt{1 + Q^2(\eta - 1/\eta)^2}}$ | $\pm 90^\circ - \arctan\!\left[Q(\eta - 1/\eta)\right]$ | 陷波点 $\omega_0 = \dfrac{1}{\sqrt{LC}}$ |
| **一阶全通（APF）** | RC 桥式 / 运放移相器 | $\dfrac{1 - \mathrm{j}\omega RC}{1 + \mathrm{j}\omega RC}$ | $1$（全频段恒定） | $-2\arctan(\omega RC)$ | 特征频率 $\omega_0 = \dfrac{1}{RC}$ |

*(表中 $\eta = \omega/\omega_0$，一阶 LPF/HPF 在 $\omega = \omega_c$ 处幅值均为 $1/\sqrt{2}$（$-3\text{ dB}$），相移分别为 $-45^\circ$ 与 $+45^\circ$。)*

---

## 典型解题思路与分析步骤

1. **求网络函数与快速定性判别滤波类型**：
   - **Step 1 列相量模型**：保持频率 $\omega$ 为变量，将电容写为 $1/(\mathrm{j}\omega C)$、电感写为 $\mathrm{j}\omega L$，用分压/分流、节点法或回路法列出 $H(\mathrm{j}\omega)$；
   - **Step 2 极限法秒判类型**：直接考察 **$\omega \to 0$（电容开路、电感短路）** 与 **$\omega \to \infty$（电容短路、电感开路）** 两个极限值——低通为 $1 \to 0$，高通为 $0 \to 1$，带通为 $0 \to 0$（中间有峰），带阻为 $1 \to 1$（中间有谷）；
   - **Step 3 求截止频率**：令 $\lvert H(\mathrm{j}\omega_c)\rvert = \lvert H\rvert_{\max}/\sqrt{2}$ 解出 $\omega_c$（或 $\omega_1, \omega_2$）。
2. **谐振电路分析与参数反求**：
   - 先识别拓扑：纯串联（令 $\operatorname{Im}[Z]=0$）、纯并联（令 $\operatorname{Im}[Y]=0$）还是混联/实际线圈并联（统一化成复导纳 $Y = G_{\text{eq}} + \mathrm{j}B_{\text{eq}}$ 后令 $B_{\text{eq}}=0$）；
   - 串联谐振紧扣三把钥匙：$R = U_S/I_0$、$Q = U_C/U_S = U_L/U_S$、$\omega_0 = 1/\sqrt{LC}$；
   - 实际线圈并联谐振遇外并负载时，先用 $R_{\text{eq}} = (R^2 + \omega_0^2 L^2)/R \approx Q^2 R$ 将串联损耗等效为并联电导，再与外电阻并联求总 $Q'$ 与总带宽。

??? example "典型计算例题速览（串联谐振反求参数 & 实际线圈并联谐振）"
    **1. RLC 串联谐振反求元件参数（教材例 14-4）**
    电源电压 $U_S = 10\text{ V}$，$\omega = 5000\text{ rad/s}$，调 $C$ 使电流达最大值 $I_0 = 200\text{ mA}$，此时 $U_C = 600\text{ V}$，求 $R, L, C, Q$。

    - **解**：电流最大即发生串联谐振 $\Rightarrow U_R = U_S = 10\text{ V}$，故 $R = U_S/I_0 = 10/0.2 = 50\,\Omega$；
    - 由电压倍增关系 $U_C = Q U_S \implies Q = 600/10 = 60$；
    - 容抗 $X_C = U_C/I_0 = 3000\,\Omega \implies C = \dfrac{1}{\omega X_C} = \dfrac{1}{5000 \times 3000} \approx 0.0667\,\mu\text{F}$；
    - 感抗 $X_L = X_C = 3000\,\Omega \implies L = \dfrac{X_L}{\omega} = \dfrac{3000}{5000} = 0.6\text{ H}$。

    **2. 实际电感线圈并联谐振与外并电阻影响（教材例 14-5）**
    电阻 $R = 10\,\Omega$、空载品质因数 $Q = 100$ 的电感线圈与电容 $C$ 并联谐振，若再并联一 $100\text{ k}\Omega$ 电阻，求新品质因数 $Q'$。

    - **解**：谐振感抗 $\omega_0 L = QR = 100 \times 10 = 1000\,\Omega$；
    - 线圈并联等效电阻 $R_{\text{eq}} = \dfrac{R^2 + (\omega_0 L)^2}{R} = \dfrac{10^2 + 1000^2}{10} \approx 100\text{ k}\Omega$；
    - 并入 $100\text{ k}\Omega$ 电阻后 $R'_{\text{eq}} = 100\text{ k}\Omega \parallel 100\text{ k}\Omega = 50\text{ k}\Omega$，故 $Q' = \dfrac{R'_{\text{eq}}}{\omega_0 L} = \dfrac{50\times 10^3}{1000} = 50$。

!!! warning "高频易错点"
    1. **混淆串、并联谐振的 $Q$ 公式与电阻影响方向**：串联谐振 $Q = \frac{1}{R}\sqrt{L/C}$（**电阻越小 $Q$ 越高**）；理想并联谐振 $Q = R\sqrt{C/L}$（**并联电阻越大 $Q$ 越高**）。对同一组 $R, L, C$，切记 $Q_{\text{并}} = 1/Q_{\text{串}}$。
    2. **错把 $U_L(\omega), U_C(\omega)$ 的最大值点当成 $\omega_0$**：只有电流 $I(\omega)$ 和电阻电压 $U_R(\omega)$ 在 $\omega = \omega_0$ 处取最大值；当 $Q > 1/\sqrt{2}$ 时，$U_C$ 峰值在 $\omega_0$ 左侧、$U_L$ 峰值在 $\omega_0$ 右侧，仅在 $Q \gg 1$ 时可近似认为位于 $\omega_0$。
    3. **忽略负载效应直接套用空载一阶滤波器公式**：RC 低通滤波器输出端若接负载电阻 $R_L$，必须先求戴维宁等效（$R_{\text{eq}} = R \parallel R_L$），此时不仅直流增益降至 $\dfrac{R_L}{R+R_L}$，截止频率也**升高**为 $\omega'_c = \dfrac{1}{(R \parallel R_L)C}$。
    4. **分贝换算误用 $10\lg$ 与 $20\lg$**：电压比/电流比（场量）换算分贝一律用 **$20\lg\lvert H\rvert$**（故 $1/\sqrt{2} \leftrightarrow -3\text{ dB}$）；功率比（能量）才用 **$10\lg(P_2/P_1)$**（故 $1/2 \leftrightarrow -3\text{ dB}$）。
    5. **带通上下限频率误算术平均**：精确关系始终是**几何平均** $\omega_0 = \sqrt{\omega_1\omega_2}$；仅当 $Q \gg 1$（窄带）时才可近似写作 $\omega_{1,2} \approx \omega_0 \mp BW/2$。

---

## 本章核心公式速查

| 知识点 | 核心公式 | 适用条件 / 备注 |
| :--- | :--- | :--- |
| **网络函数与分贝增益** | $H(\mathrm{j}\omega) = \dfrac{\dot{R}(\mathrm{j}\omega)}{\dot{E}_S(\mathrm{j}\omega)} = \lvert H\rvert\angle\theta,\quad L(\omega) = 20\lg\lvert H(\mathrm{j}\omega)\rvert\;\text{dB}$ | $-3\text{ dB} \iff \lvert H\rvert = 1/\sqrt{2}$（半功率点） |
| **谐振角频率与特性阻抗** | $\omega_0 = \dfrac{1}{\sqrt{LC}},\quad \rho = \sqrt{\dfrac{L}{C}} = \omega_0 L = \dfrac{1}{\omega_0 C} = \dfrac{1}{\gamma}$ | 串联 / 理想并联谐振通用 |
| **品质因数 $Q$（串 / 并）** | $Q_{\text{串}} = \dfrac{\rho}{R} = \dfrac{\omega_0 L}{R} = \dfrac{1}{\omega_0 RC},\quad Q_{\text{并}} = \dfrac{\gamma}{G} = R\sqrt{\dfrac{C}{L}}$ | 同元件 $Q_{\text{并}} = 1/Q_{\text{串}}$；$U_{L0}=U_{C0}=Q_{\text{串}}U_S$ |
| **相对抑制比与通频带** | $\dfrac{I(\omega)}{I(\omega_0)} = \dfrac{1}{\sqrt{1 + Q^2(\eta - 1/\eta)^2}},\quad BW = \omega_2 - \omega_1 = \dfrac{\omega_0}{Q}$ | $\eta = \omega/\omega_0$，$\omega_1\omega_2 = \omega_0^2$；串 $R/L$，并 $G/C$ |
| **实际线圈并联谐振** | $\omega_0 = \sqrt{\dfrac{1}{LC} - \left(\dfrac{R}{L}\right)^2},\quad R_{\text{eq}} = \dfrac{L}{RC} \approx Q^2 R$ | 需 $R < \sqrt{L/C}$；高 $Q$ 时 $\omega_0 \approx 1/\sqrt{LC}$ |
| **一阶 RC / RL 截止频率** | $\omega_c = \dfrac{1}{RC}\;\text{(RC)},\quad \omega_c = \dfrac{R}{L}\;\text{(RL)},\quad f_c = \dfrac{\omega_c}{2\pi}$ | 一阶低通 / 高通阻带斜率 $\pm 20\text{ dB/dec}$ |
| **文氏电桥与全通网络** | $H_{\text{Wien}} = \dfrac{1}{3 + \mathrm{j}(\omega RC - 1/\omega RC)},\quad H_{\text{APF}} = \dfrac{1 - \mathrm{j}\omega RC}{1 + \mathrm{j}\omega RC}$ | 文氏 $\omega_0 = 1/RC$ 处 $H=1/3$；全通 $\lvert H\rvert \equiv 1$ |
