# 第10章 信号处理与信号产生电路

!!! abstract "本章定位与核心脉络"
    放大电路在模拟系统中不仅用于“放大”，还承担**频域选择（滤波）**与**自激产生激励源（振荡）**两大核心任务。本章前半部分（10.1～10.4）在运放负反馈线性区基础上，借助 RC 网络构建一阶、二阶压控电压源（Sallen-Key）有源滤波器及集成开关电容滤波器，用特征频率 $\omega_0$ 与品质因数 $Q$ 刻画选频特性；后半部分（10.5～10.8）转入**正反馈**领域：利用选频正反馈与非线性稳幅产生正弦波（RC 文氏电桥、LC 三点式、石英晶体振荡器），利用滞回比较器与 RC 充放电/积分产生方波、三角波与锯齿波等非正弦信号。

---

## 10.1 滤波电路基本概念与分类

### 1. 滤波器分类与有源优势

- **按通带频率划分**：低通（LPF）、高通（HPF）、带通（BPF）、带阻/陷波（BSF/Notch）及全通（APF，幅频恒定、仅调节相移）。
- **有源滤波 vs 无源滤波**：有源滤波器采用**运放 + RC 网络**，无需笨重易受磁干扰的电感，且具有电压放大能力、高输入电阻与低输出电阻（级联时无互相负载效应）；局限在于受运放单位增益带宽 $BW_G$ 与转换速率 $S_R$ 约束，主要工作于低中频（一般 $< 1\text{ MHz}$）。

### 2. 五类理想滤波器幅频特性与经典逼近方式

<figure class="ed-figure" markdown="span">
  ![图 10-1 五类理想滤波器（LPF/HPF/BPF/BEF/APF）幅频特性（左）与五种经典频率逼近曲线对比（右）](../../assets/analog/ch10/c10-01-filter-types-approx.png)
  <figcaption>图 10-1 理想 LPF/HPF/BPF/BEF/APF 幅频特性（左）及巴特沃斯、贝塞尔、切比雪夫、反切比雪夫与椭圆逼近对比（右，武理 PPT）</figcaption>
</figure>

> **运算电路 vs 有源滤波器核心辨析（武理 PPT S15）**：二者均引入深度负反馈、运放均工作在线性区（可用“虚短/虚断”列节点方程）；但**运算电路研究时域问题**（关注 $v_o = f(v_i)$ 瞬时波形运算），而**有源滤波器研究频域问题**（关注幅频响应 $\lvert\dot{A}(jf)\rvert$、通带增益 $A_0$、截止频率 $f_p$ 与阻带下降速率）。

| 逼近类型 | 幅频特性特点 | 过渡带陡峭度 | 相频/时域特性 | 二阶特征 $Q$ 值 |
| :--- | :--- | :--- | :--- | :--- |
| **巴特沃斯（Butterworth）** | 通带**最大平坦**，单调下降无纹波 | 适中（阻带 $-20n\text{ dB/dec}$） | 阶跃响应轻微过冲，综合折中最佳 | $Q = \frac{\sqrt{2}}{2} \approx 0.707$ |
| **切比雪夫（Chebyshev）** | 通带等波纹（I 型）或阻带等波纹（II 型） | **最陡峭**（同等阶数下） | 相位非线性较重，脉冲振铃明显 | $Q > 0.707$（随纹波增大） |
| **贝塞尔（Bessel）** | 通带无纹波但较早开始缓慢滚降 | 最平缓 | **最大平坦群时延**（线性相位最好），脉冲几乎无过冲 | $Q = \frac{1}{\sqrt{3}} \approx 0.577$ |

---

## 10.2 一阶有源滤波电路与带通/带阻组合原理

<figure class="ed-figure" markdown="span">
  ![图 10-2 一阶同相有源低通滤波器及幅频特性（上）与低通/高通串联构成 BPF、并联构成 BEF 原理（下）](../../assets/analog/ch10/c10-02-active-lpf-bpf-bef.png)
  <figcaption>图 10-2 一阶同相有源低通滤波器（上）及由 LPF 与 HPF 串联得带通（$\omega_L<\omega_H$）、并联得带阻（$\omega_L>\omega_H$）原理（下，武理 PPT）</figcaption>
</figure>

> **串联带通 vs 并联带阻的必考频率条件（图 10-2 下）**：
> - **宽带带通（BPF）** = 低通（截止 $\omega_H$）与高通（截止 $\omega_L$）**串联**，**必须满足 $\omega_L < \omega_H$**（交集形成通带 $[\omega_L, \omega_H]$）；
> - **宽带带阻（BEF）** = 低通（截止 $\omega_H$）与高通（截止 $\omega_L$）**并联相加**，**必须满足 $\omega_L > \omega_H$**（并集在 $[\omega_H, \omega_L]$ 之间形成阻带）！

在同相比例运算放大器（通带电压增益 $A_{vp} = 1 + \dfrac{R_f}{R_1}$）输入端接入一阶 RC 选频网络，利用理想运放“虚断”（$I_+(s) = 0$，RC 网络无负载效应）即可由分压公式直接推导出传递函数：

- **一阶有源低通（LPF）**（信号经 $R$ 进同相端，$C$ 对地）：

    $$
    V_+(s) = \frac{\dfrac{1}{sC}}{R + \dfrac{1}{sC}} V_i(s) = \frac{1}{1 + sRC} V_i(s), \qquad V_o(s) = A_{vp} V_+(s)
    $$

    $$
    \Longrightarrow \quad A_v(s) = \frac{V_o(s)}{V_i(s)} = \frac{A_{vp}}{1 + s R C} = \frac{A_{vp}}{1 + s/\omega_0}, \qquad \omega_0 = \frac{1}{RC}, \quad f_0 = \frac{1}{2\pi RC}
    $$

- **一阶有源高通（HPF）**（$R$ 与 $C$ 互换，信号经 $C$ 进同相端，$R$ 对地）：

    $$
    V_+(s) = \frac{R}{R + \dfrac{1}{sC}} V_i(s) = \frac{sRC}{1 + sRC} V_i(s) \;\Longrightarrow\; A_v(s) = \frac{A_{vp} \cdot (s/\omega_0)}{1 + s/\omega_0}, \qquad \omega_0 = \frac{1}{RC}, \quad f_0 = \frac{1}{2\pi RC}
    $$

一阶滤波器在阻带的衰减斜率仅为 $\pm 20\text{ dB/dec}$，对邻频干扰抑制能力弱，实际工程广泛采用二阶及多级级联的高阶有源滤波器。

---

## 10.3 高阶有源滤波电路

### 1. 二阶有源滤波标准传递函数（表 10.3.2，康华光第7版 p.400）与巴特沃斯高阶增益（表 10.3.1，p.393）

| 滤波器类型 | 标准传递函数 $A_v(s)$（归一化 $s_n = s/\omega_0$） | 关键特征参数 |
| :--- | :--- | :--- |
| **二阶低通（LPF）** | $\dfrac{A_0}{1 + \dfrac{1}{Q}\left(\dfrac{s}{\omega_c}\right) + \left(\dfrac{s}{\omega_c}\right)^2}$ | 阻带 $-40\text{ dB/dec}$；$Q > 0.707$ 时在 $\omega_c$ 附近出现谐振峰 |
| **二阶高通（HPF）** | $\dfrac{A_0 \left(\dfrac{s}{\omega_c}\right)^2}{1 + \dfrac{1}{Q}\left(\dfrac{s}{\omega_c}\right) + \left(\dfrac{s}{\omega_c}\right)^2}$ | 阻带 $+40\text{ dB/dec}$；高频极限增益为 $A_0$ |
| **二阶带通（BPF）** | $\dfrac{A_0 \cdot \dfrac{s}{Q\omega_0}}{1 + \dfrac{1}{Q}\left(\dfrac{s}{\omega_0}\right) + \left(\dfrac{s}{\omega_0}\right)^2}$ | 中心角频率 $\omega_0$，通频带 $BW = f_H - f_L = \dfrac{f_0}{Q}$ |
| **二阶带阻（BSF）** | $\dfrac{A_0\left[1 + \left(\dfrac{s}{\omega_0}\right)^2\right]}{1 + \dfrac{1}{Q}\left(\dfrac{s}{\omega_0}\right) + \left(\dfrac{s}{\omega_0}\right)^2}$ | 陷波频率 $f_0$ 处增益理想为零，常用于 $50\text{ Hz}$ 工频陷波 |

**表 10.3.1 巴特沃斯低通（高通）有源滤波电路阶数 $n$ 与各二阶节单级增益 $A_0$ 关系**：

| 滤波器阶数 $n$ | 第 1 节 $A_{01}$ | 第 2 节 $A_{02}$ | 第 3 节 $A_{03}$ | 第 4 节 $A_{04}$ | 总通带增益 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **2 阶** | $1.586$ | — | — | — | $1.586$ |
| **4 阶** | $1.152$ | $2.235$ | — | — | $2.575$ |
| **6 阶** | $1.068$ | $1.586$ | $2.483$ | — | $4.206$ |
| **8 阶** | $1.038$ | $1.337$ | $1.889$ | $2.610$ | $6.842$ |

### 2. 压控电压源（VCVS / Sallen-Key）二阶有源滤波电路

<figure class="ed-figure" markdown="span">
  ![图 10-2 常用有源滤波器全集：一阶有源 LPF、Sallen-Key HPF、多路反馈 MFB 带通与双 T 陷波](../../assets/analog/a10-active-filters-all.svg)
  <figcaption>图 10-2 常用有源滤波器全集：一阶有源 LPF、Sallen-Key HPF、多路反馈 MFB 带通与双 T 陷波</figcaption>
</figure>

- **等元件二阶压控电压源低通滤波器（完整 $s$ 域节点方程推导，康华光第 7 版 §10.3.1）**：
    输入 $V_i$ 经第一只 $R$ 接中间节点 $A$，再经第二只 $R$ 接运放同相端 $P$；节点 $P$ 接对地电容 $C$，节点 $A$ 接电容 $C$ 至运放输出端 $V_o$ 构成高频正反馈；运放构成同相比例放大器，通带直流增益 $A_{vp} = 1 + \dfrac{R_f}{R_1}$。
    1. 由理想运放同相比例关系得：$V_o = A_{vp} V_P \;\Longrightarrow\; V_P = \dfrac{V_o}{A_{vp}}$；
    2. 对同相输入节点 $P$ 列写 $s$ 域 KCL（虚断 $I_+ = 0$）：

        $$
        \frac{V_P - V_A}{R} + s C V_P = 0 \;\Longrightarrow\; V_A = (1 + sRC) V_P = \frac{1 + sRC}{A_{vp}} V_o
        $$

    3. 对中间节点 $A$ 列写 $s$ 域 KCL：

        $$
        \frac{V_A - V_i}{R} + \frac{V_A - V_P}{R} + sC(V_A - V_o) = 0
        $$

        两边同乘 $R$ 并整理得：$(2 + sRC)V_A - V_P - sRC V_o = V_i$；
    4. 将第 1、2 步的 $V_P$ 与 $V_A$ 全部用 $V_o$ 代入：

        $$
        \begin{aligned}
        V_i &= \big[(2 + sRC)(1 + sRC) - 1 - A_{vp} sRC\big] \frac{V_o}{A_{vp}} \\
        &= \big[(sRC)^2 + (3 - A_{vp}) sRC + 1\big] \frac{V_o}{A_{vp}}
        \end{aligned}
        $$

    5. 取比值 $V_o(s)/V_i(s)$，分子分母同除以 $(RC)^2$ 即得传递函数：

        $$
        A_v(s) = \frac{V_o(s)}{V_i(s)} = \frac{A_{vp}}{1 + (3 - A_{vp})sRC + (sRC)^2} = \frac{A_{vp} \cdot \dfrac{1}{(RC)^2}}{s^2 + \dfrac{3 - A_{vp}}{RC}s + \dfrac{1}{(RC)^2}}
        $$

    对照二阶标准分母 $s^2 + \dfrac{\omega_0}{Q}s + \omega_0^2$ 直接得出核心参数：

    $$
    \omega_0 = \frac{1}{RC}, \qquad Q = \frac{1}{3 - A_{vp}}
    $$

- **稳定性与特性调节**：
    - 极点位于左半平面要求 $3 - A_{vp} > 0 \implies A_{vp} < 3$；若 $A_{vp} \ge 3$，系统将产生**自激振荡**。
    - 令 $Q = 0.707$ 即得二阶巴特沃斯低通，对应通带增益 $A_{vp} = 3 - \sqrt{2} \approx 1.586$（即 $R_f / R_1 \approx 0.586$）。
- **Sallen-Key 二阶高通**：将等值 $R$ 与 $C$ 全部对调，特征频率与品质因数表达式完全不变（$\omega_0 = \frac{1}{RC}$，$Q = \frac{1}{3-A_{vp}}$），同样须满足 $A_{vp} < 3$。
- **二阶带通与双 T 有源带阻**：
    - **无限增益多路反馈（MFB）二阶带通**：运放反相端接输入电阻 $R_1$ 与对地电阻 $R_3$，输出经电阻 $R_2$ 和电容 $C$ 双路反馈至反相端与输入节点，可同时独立设定中心频率 $\omega_0$、中心增益 $A_{v0}$ 与品质因数 $Q$（反相输出，常用于中等 $Q < 20$ 的窄带选频，带宽 $BW = f_0/Q$）。
    - **有源双 T 陷波（带阻）**：由对称双 T 网络（低通 T：$R, R, 2C$ 与高通 T：$C, C, R/2$ 并联，陷波频率 $f_0 = \frac{1}{2\pi RC}$）配同相跟随器构成；无源双 T 的 $Q = 0.25$（陷波太宽），将双 T 公共接地端改接至输出分压正反馈（反馈系数 $k < 1$）后，品质因数提升为：

        $$
        Q = \frac{1}{4(1 - k)}
        $$

        增大 $k$（靠近 $1$）可获得极尖锐的 $50\text{ Hz}$ 工频陷波谷。
- **高阶扩展**：$N$ 阶滤波器通常分解为 $\lfloor N/2 \rfloor$ 个二阶节（奇数阶另加一阶节）直接**级联**，每节独立分配归一化 $Q_i$（不可简单将多个相同巴特沃斯节串联）。

---

## 10.4 开关电容滤波器（SCF）

单片集成电路难以制造高阻值、高精度的片上电阻，导致传统 RC 有源滤波器在芯片内极难实现精确的 $\omega_0$。**开关电容技术**用高频开关与微小电容等效代替大电阻：

1. **等效电阻原理**：由两相不交叠高频时钟 $\phi_1, \phi_2$（时钟频率 $f_c = 1/T_c \gg f_{\text{signal}}$）交替控制两个 MOS 开关，在每个时钟周期 $T_c$ 内，电容 $C_S$ 先接节点 1 充电至 $v_1$，再切换至节点 2 放电至 $v_2$，每周期净转移电荷 $\Delta q = C_S(v_1 - v_2)$。
2. **等效阻值与特征频率**：

    $$
    I_{\text{avg}} = \frac{\Delta q}{T_c} = f_c C_S (v_1 - v_2) \implies R_{\text{eq}} = \frac{v_1 - v_2}{I_{\text{avg}}} = \frac{1}{f_c C_S}
    $$

    代入一阶积分器/滤波器时间常数得：

    $$
    \omega_0 = \frac{1}{R_{\text{eq}} C} = f_c \frac{C_S}{C}
    $$

3. **工程优势与局限**：MOS 工艺下片上电容**比值** $C_S/C$ 精度可达 $0.1\%$ 以内且温漂抵消；只需改变时钟频率 $f_c$ 即可实现**数字程控调谐截止频率**。缺点是属于离散时间采样系统，前端需加模拟抗混叠滤波，后端需加平滑滤波去除时钟馈通噪声。

---

## 10.5 正弦波振荡电路的振荡条件

正弦波振荡电路在**无外部交流输入**条件下，通过正反馈回路将内部热噪声或上电瞬变中的某一特定频率分量选出并不断放大，最终稳定为等幅正弦输出。其基本结构包含四大环节：**放大电路、选频网络、正反馈网络、稳幅环节**。

设基本放大电路开环增益为 $\dot{A}(j\omega)$，反馈网络反馈系数为 $\dot{F}(j\omega)$，则环路增益为 $\dot{T}(j\omega) = \dot{A}(j\omega)\dot{F}(j\omega)$：

1. **自激振荡平衡条件（巴克豪森准则）**：

    $$
    \dot{A}(j\omega_0)\dot{F}(j\omega_0) = 1 \iff \begin{cases} \lvert \dot{A}(j\omega_0)\dot{F}(j\omega_0) \rvert = 1 & \text{（幅值平衡条件）} \\ \varphi_A(\omega_0) + \varphi_F(\omega_0) = 2n\pi \quad (n = 0, \pm 1, \pm 2, \dots) & \text{（相位平衡条件，即正反馈）} \end{cases}
    $$

2. **起振条件**：为使初始微弱噪声能够自我增长，起振瞬间必须满足：

    $$
    \lvert \dot{A}(j\omega_0)\dot{F}(j\omega_0) \rvert > 1 \quad \text{且} \quad \varphi_A(\omega_0) + \varphi_F(\omega_0) = 2n\pi
    $$

3. **稳幅原理**：随振荡幅值增大，非线性稳幅元件使 $\lvert \dot{A}\dot{F} \rvert$ 从大于 $1$ 自动平滑回落至 $1$；若仅靠放大器进入饱和/截止区限幅，则输出正弦波会产生严重削波失真。

---

## 10.6 RC 正弦波振荡电路（文氏电桥与三节移相式）

<figure class="ed-figure" markdown="span">
  ![图 10-4 RC 串并联选频特性（左）、文氏电桥振荡器与二极管稳幅（中）及三节 RC 移相式振荡器（右）](../../assets/analog/ch10/c10-03-wien-rc-oscillators.png)
  <figcaption>图 10-4 RC 串并联选频幅频/相频特性（左）、文氏电桥基本/桥路/二极管稳幅电路（中）与三节 RC 移相振荡器（右，武理 PPT）</figcaption>
</figure>

> **武理 PPT 高频辨析题（给 RC 串并联网络配放大级，S40）**：
> - 能否用**单级共射**？**不能**（反相 $180^\circ$，不符合相位条件）；
> - 能否用**共集（射极跟随器）**？**不能**（同相但 $A_v < 1 < 3$，不符合幅值起振条件）；
> - 能否用**共基**？**不能**（同相且增益可 $>3$，但输入电阻太小会严重分流破坏选频网络特性）；
> - 能否用**两级共射**？**可以**（两级倒相总相移 $0^\circ$ 且增益易大于 $3$，配高输入电阻即可起振）！

文氏电桥（Wien Bridge）是最经典的低频（$1\text{ Hz}\sim 1\text{ MHz}$）RC 正弦波振荡电路，由 **RC 串并联选频正反馈网络**与**同相比例放大电路**组成。

1. **选频网络特性完整推导（康华光第 7 版 §10.6.1）**：
    设串联臂阻抗 $Z_s = R + \dfrac{1}{j\omega C}$，并联臂阻抗 $Z_p = R \parallel \dfrac{1}{j\omega C} = \dfrac{R}{1 + j\omega RC}$（即 $Y_p = \dfrac{1}{Z_p} = \dfrac{1}{R} + j\omega C$）。计算比值 $\dfrac{Z_s}{Z_p}$：

    $$
    \frac{Z_s}{Z_p} = Z_s Y_p = \left(R + \frac{1}{j\omega C}\right)\left(\frac{1}{R} + j\omega C\right) = 1 + j\omega RC + \frac{1}{j\omega RC} + 1 = 2 + j\left(\omega RC - \frac{1}{\omega RC}\right)
    $$

    代入分压公式即得反馈系数 $\dot{F}(j\omega)$（令 $\omega_0 = \dfrac{1}{RC}$）：

    $$
    \dot{F}(j\omega) = \frac{Z_p}{Z_s + Z_p} = \frac{1}{1 + \dfrac{Z_s}{Z_p}} = \frac{1}{3 + j\left(\omega RC - \dfrac{1}{\omega RC}\right)} = \frac{1}{3 + j\left(\dfrac{\omega}{\omega_0} - \dfrac{\omega_0}{\omega}\right)}
    $$

    拆分出幅频响应与相频响应：

    $$
    \lvert \dot{F}(j\omega) \rvert = \frac{1}{\sqrt{9 + \left(\dfrac{\omega}{\omega_0} - \dfrac{\omega_0}{\omega}\right)^2}}, \qquad \varphi_F(\omega) = -\arctan\left[\frac{1}{3}\left(\frac{\omega}{\omega_0} - \frac{\omega_0}{\omega}\right)\right]
    $$

    - 令虚部为零（$\varphi_F(\omega_0) = 0^\circ$）得振荡频率：

        $$
        \omega_0 = \frac{1}{RC}, \qquad f_0 = \frac{1}{2\pi RC}
        $$

    - 在 $\omega = \omega_0$ 处：分母虚部为零，$\lvert \dot{F}(j\omega_0) \rvert = \dfrac{1}{3}$ 取得唯一最大值，且相移 $\varphi_F(\omega_0) = 0^\circ$（同相）。
2. **放大与起振条件**：因 $\varphi_F = 0^\circ$，需接同相放大器（$\varphi_A = 0^\circ$），其电压增益 $A_v = 1 + \frac{R_f}{R_1}$。
    - **起振条件**：$A_v \cdot \frac{1}{3} > 1 \implies A_v > 3 \implies R_f > 2 R_1$。
3. **常用稳幅方案**：
    - **双向并联二极管稳幅**：将 $R_f$ 拆为 $R_{f1} + (R_{f2} \parallel D_1 \parallel D_2)$（两二极管反并联）。起振时输出小、二极管截止，$A_v = 1 + \frac{R_{f1}+R_{f2}}{R_1} > 3$；幅值升至二极管导通后，其动态电阻减小使等效反馈电阻下降，自动将 $A_v$ 稳定在 $3$。
    - **热敏电阻稳幅**：$R_1$ 采用正温度系数（PTC）热敏电阻（或小灯泡），或 $R_f$ 采用负温度系数（NTC）热敏电阻。因热惯性远大于信号周期，可实现极低总谐波失真（THD）的平滑稳幅。
4. **调频方式与 RC 移相式对比**：
    - 文氏电桥通过**同轴双联电位器**同步调节两个 $R$（连续微调），并通过波段开关同步切换两个 $C$（粗调档位），可在宽频带内保持起振条件不变。
    - 另一种 **RC 移相式振荡器**采用三节相同 RC 网络级联提供 $180^\circ$ 相移并配合反相放大器（$180^\circ$），其振荡频率为 $f_0 = \frac{1}{2\pi\sqrt{6}RC}$，起振需 $\lvert A_v \rvert > 29$；因调频须三联同步且选频性不如文氏电桥，仅适用于固定单频低成本振荡。

---

## 10.7 LC 正弦波振荡电路

当振荡频率高于 $1\text{ MHz}$ 时，RC 元件尺寸与分布电容制约显著，通常改用 **LC 谐振回路**（$f_0 = \frac{1}{2\pi\sqrt{LC}}$，谐振时呈纯阻性且并联阻抗最大 $R_p = Q\omega_0 L$）选频。

### 1. 常见 LC 振荡拓扑对比

| 振荡器类型 | 反馈方式与结构特征 | 振荡频率 $f_0$ | 性能特点与适用场景 |
| :--- | :--- | :--- | :--- |
| **变压器反馈式** | 共射放大（$180^\circ$）+ 变压器原副边倒相（$180^\circ$） | $\frac{1}{2\pi\sqrt{LC}}$ | 易起振、易于阻抗匹配，但分布电容影响大、频率稳定度较差 |
| **电感三点式（哈特莱 Hartley）** | 接发射极 $e$ 的两电抗为电感 $L_1, L_2$，接 $c$-$b$ 为电容 $C$ | $\frac{1}{2\pi\sqrt{(L_1+L_2+2M)C}}$ | 耦合紧易起振、调单电容 $C$ 调频方便；电感对高次谐波呈高阻，**波形失真较大** |
| **电容三点式（考毕兹 Colpitts）** | 接发射极 $e$ 的两电抗为电容 $C_1, C_2$，接 $c$-$b$ 为电感 $L$ | $\frac{1}{2\pi\sqrt{L \frac{C_1 C_2}{C_1+C_2}}}$ | 电容对高次谐波旁路强、**输出波形好**、频率高；但调频较不便（改进型：克拉泼/西勒电路） |
| **石英晶体振荡器** | 利用晶体极高 $Q$ 值（$10^4\sim 10^6$）串联或并联谐振 | $f_s$ 或 $f_s < f_0 < f_p$ | **频率稳定度极高**（$10^{-6}\sim 10^{-8}$），广泛用于 MCU 时钟与通信本振 |

### 2. 三点式振荡电路相位判别准则：“射同余异”

<figure class="ed-figure" markdown="span">
  ![图 10-4 哈特莱（电感三点式）、考毕兹（电容三点式）与石英晶体等效电路](../../assets/analog/a10-lc-crystal-osc.svg)
  <figcaption>图 10-4 哈特莱（电感三点式）、考毕兹（电容三点式）与石英晶体等效电路</figcaption>
</figure>

在三点式 LC 振荡电路的交流等效回路中，三个纯电抗 $X_{be}, X_{ce}, X_{cb}$ 首尾成环连接晶体管三极（对 FET 则对应 $g, s, d$）：

- **判别口诀**：接发射极 $e$（或源极 $s$）的两个电抗 $X_{be}$ 与 $X_{ce}$ 必须**同性质**（同为电感或同为电容），另一电抗 $X_{cb}$ 必须与它们**异性质**。
- **相位平衡严格代数证明**：
    1. 回路串联谐振时总电抗为零：

        $$
        X_{be} + X_{ce} + X_{cb} = 0
        $$

    2. 以发射极 $e$ 为参考电位，晶体管处于共射放大态（$\varphi_A = 180^\circ$）。输出电压取自集-射间 $\dot{V}_o = \dot{V}_{ce}$，反馈电压取自基-射间 $\dot{V}_f = \dot{V}_{be}$。忽略输入分流时，回路环流 $\dot{I}$ 依次流过 $X_{ce}$（从 $c\to e$）和 $X_{be}$（从 $e\to b$），故 $\dot{V}_{ce} = j X_{ce} \dot{I}$、$\dot{V}_{be} = -j X_{be} \dot{I}$，反馈系数为：

        $$
        \dot{F} = \frac{\dot{V}_f}{\dot{V}_o} = \frac{\dot{V}_{be}}{\dot{V}_{ce}} = -\frac{X_{be}}{X_{ce}}
        $$

    3. 为满足正反馈相位条件 $\varphi_A + \varphi_F = 360^\circ$，因 $\varphi_A = 180^\circ$，必要求 $\varphi_F = 180^\circ$，即 $\dot{F} < 0 \implies \dfrac{X_{be}}{X_{ce}} > 0$，因此 **$X_{be}$ 与 $X_{ce}$ 必须同号（同性质）**；再代入谐振方程 $X_{cb} = -(X_{be} + X_{ce})$，必得 **$X_{cb}$ 与二者异号（异性质）**，严格证毕“射同余异”！

### 3. 石英晶体的串/并联谐振与稳频机理

<figure class="ed-figure" markdown="span">
  ![图 10-5 石英晶体谐振器的电抗—频率特性曲线（fs 与 fp 间感性稳频区）](../../assets/analog/a10-crystal-reactance.svg)
  <figcaption>图 10-5 石英晶体谐振器的电抗—频率特性曲线（fs 与 fp 间感性稳频区）</figcaption>
</figure>

- **等效电路与电抗 $X(\omega)$ 严格推导**：动态串联支路 $L_q, C_q, r_q$ 与静电容 $C_0$ 并联（典型 $C_q \ll C_0$）。忽略极小损耗电阻 $r_q$，设 $Z_1 = j\omega L_q + \dfrac{1}{j\omega C_q} = \dfrac{1 - \omega^2 L_q C_q}{j\omega C_q}$、$Z_0 = \dfrac{1}{j\omega C_0}$，并联总阻抗为：

    $$
    Z(j\omega) = \frac{Z_1 Z_0}{Z_1 + Z_0} = \frac{\dfrac{1-\omega^2 L_q C_q}{j\omega C_q}\cdot\dfrac{1}{j\omega C_0}}{\dfrac{1-\omega^2 L_q C_q}{j\omega C_q} + \dfrac{1}{j\omega C_0}} = \frac{1}{j\omega C_0}\cdot\frac{1 - \omega^2 L_q C_q}{1 + \dfrac{C_q}{C_0} - \omega^2 L_q C_q}
    $$

    令串联谐振角频率 $\omega_s = \dfrac{1}{\sqrt{L_q C_q}}$、并联谐振角频率 $\omega_p = \sqrt{\dfrac{1 + C_q/C_0}{L_q C_q}} = \omega_s\sqrt{1 + \dfrac{C_q}{C_0}}$，化简得纯电抗 $Z(j\omega) = j X(\omega)$：

    $$
    X(\omega) = -\frac{1}{\omega C_0}\cdot\frac{\omega^2 - \omega_s^2}{\omega^2 - \omega_p^2}, \qquad f_s = \frac{1}{2\pi\sqrt{L_q C_q}}, \qquad f_p = f_s\sqrt{1 + \frac{C_q}{C_0}} \approx f_s
    $$

- **由 $X(\omega)$ 符号直接判定三区间特性**：
    1. $f < f_s$（分子 $<0$、分母 $<0$）：$X(\omega) < 0$，呈容性；
    2. **$f_s < f < f_p$**（分子 $>0$、分母 $<0$）：$X(\omega) > 0$，在极窄频带内呈**感性**（斜率极大，频稳核心区）；
    3. $f > f_p$（分子 $>0$、分母 $>0$）：$X(\omega) < 0$，呈容性。
- **两种应用形式**：
    - **并联型晶体振荡器**：晶体取代电容三点式中的电感 $L$，工作于 $f_s < f_0 < f_p$ 的感性窄带内（如单片机常用皮尔斯 Pierce 晶振）。
    - **串联型晶体振荡器**：晶体串联于正反馈通路，工作于 $f_0 = f_s$，谐振时阻抗最小（仅 $r_q$）正反馈最强，偏离则失谐停振。

---

## 10.8 非正弦信号产生电路

非正弦电路中运放工作于**非线性区**（开环或正反馈），输出电压仅有正负两个限幅电平 $\pm V_{OM}$（或经双向稳压管钳位于 $\pm V_Z$）。

### 1. 电压比较器：单限、输出限幅、滞回与窗口比较器

<figure class="ed-figure" markdown="span">
  ![图 10-7 比较器四种输出稳压管限幅电路（上）、反相滞回比较器（左下）与窗口比较器电路及传输特性（右下）](../../assets/analog/ch10/c10-04-comparators-clamp-hyst-win.png)
  <figcaption>图 10-7 电压比较器输出限幅配置（上，注意稳压管前必串限流电阻 $R$）、滞回比较器与传输特性（左下）及窗口比较器（右下，武理 PPT）</figcaption>
</figure>

> **滞回比较器传输特性平移与翻转修改口诀（武理 PPT S57 必考）**：
> - **左右平移**滞回环：改变参考电压 **$U_{\text{REF}}$**（$U_{\text{REF}}\uparrow \implies$ 整个滞回环向右平移，回差宽度 $\Delta U_T$ 不变）；
> - **上下平移 / 改变高低温幅值**：修改输出端的**稳压管限幅电路**（改变 $U_{OH}, U_{OL}$）；
> - **改变跃变方向（逆时针 $\leftrightarrow$ 顺时针）**：互换输入信号 $u_I$ 与参考基准 $U_{\text{REF}}$ 所接的**反相/同相输入端**（反相滞回 $\leftrightarrow$ 同相滞回）。

- **单限比较器**：运放开环工作，输入 $v_i$ 与单一参考电平 $V_{\text{REF}}$ 比较。灵敏度高，但当 $v_i$ 在 $V_{\text{REF}}$ 附近叠加工频/热噪声时，输出会产生高频抖动误翻转。
- **滞回比较器（施密特触发器）**：在运放输出端与**同相输入端**间引入正反馈电阻网络，产生上下两个不同翻转阈值 $V_{TH}$ 与 $V_{TL}$，回差宽度 $\Delta V_T = V_{TH} - V_{TL}$ 有效屏蔽幅值小于 $\Delta V_T$ 的干扰噪声。
    - 典型**反相输入滞回比较器**（$v_i$ 接反相端，同相端由 $R_1$ 接 $V_{\text{REF}}$、$R_2$ 接输出 $v_o = \pm V_Z$）：
        由叠加定理得 $v_+ = \frac{R_2}{R_1+R_2}V_{\text{REF}} + \frac{R_1}{R_1+R_2}v_o$，令 $v_- = v_+$ 得：

        $$
        V_{TH} = \frac{R_2 V_{\text{REF}} + R_1 V_Z}{R_1+R_2}, \qquad V_{TL} = \frac{R_2 V_{\text{REF}} - R_1 V_Z}{R_1+R_2}, \qquad \Delta V_T = \frac{2R_1}{R_1+R_2}V_Z
        $$

        特别地，当 $V_{\text{REF}} = 0$ 时阈值对称：$V_{TH,TL} = \pm F V_Z$，其中反馈系数 $F = \frac{R_1}{R_1+R_2}$。
    - **电压传输特性（VTC）方向口诀**：画滞回环时，**反相输入滞回比较器**随 $v_i$ 增大输出由 $+V_Z$ 下跳至 $-V_Z$（回线呈**逆时针**方向）；**同相输入滞回比较器**随 $v_i$ 增大输出由 $-V_Z$ 上跳至 $+V_Z$（回线呈**顺时针**方向）。
- **窗口比较器（双限比较器）**：由两个单限比较器并联经二极管“线或”或逻辑门组成，设定上下限参考电压 $V_{RH} > V_{RL}$。当 $v_i \in (V_{RL}, V_{RH})$ 时输出一种电平，越出窗口（$v_i > V_{RH}$ 或 $v_i < V_{RL}$）则翻转报警，广泛用于电压越界监控与 ADC 范围检测。

### 2. 方波（占空比可调）与三角波 / 锯齿波发生电路

<figure class="ed-figure" markdown="span">
  ![图 10-8 占空比可调多谐振荡器（左）与同相滞回+积分级联锯齿波/三角波发生器及波形（右）](../../assets/analog/ch10/c10-05-square-duty-sawtooth.png)
  <figcaption>图 10-8 占空比可调方波发生器与 $u_C/u_O$ 波形（左）及同相滞回比较器+反相积分器构成的锯齿波/三角波电路（右，武理 PPT）</figcaption>
</figure>

由**反相输入滞回比较器**（$V_{\text{REF}}=0$，阈值 $\pm F V_Z$）与 **$R_f C$ 充放电延迟负反馈环路**组成：

- 设 $v_o = +V_Z$ 时，$v_o$ 经 $R_f$ 对 $C$ 正向指数充电，初值 $v_C(0^+) = -FV_Z$、稳态终值 $v_C(\infty) = +V_Z$；当 $v_C$ 升至 $+FV_Z$ 时，比较器翻转为 $v_o = -V_Z$，随即反向放电至 $-FV_Z$，如此周而复始。
- **周期 $T$ 严格推导（一阶 RC 三要素法）**：
    设 $t=0$ 时输出跳变至 $v_o = +V_Z$，电容初值 $v_C(0^+) = -FV_Z$、稳态终值 $v_C(\infty) = +V_Z$、时间常数 $\tau = R_f C$。由三要素公式写出正向充电曲线：

    $$
    v_C(t) = v_C(\infty) + \big[v_C(0^+) - v_C(\infty)\big] e^{-t/(R_f C)} = V_Z - (1 + F) V_Z e^{-t/(R_f C)}
    $$

    经过半周期 $t = \dfrac{T}{2}$ 时，$v_C$ 恰好充至上阈值 $+FV_Z$ 触发翻转：

    $$
    F V_Z = V_Z - (1 + F) V_Z e^{-T/(2 R_f C)} \;\Longrightarrow\; e^{-T/(2 R_f C)} = \frac{1 - F}{1 + F} \;\Longrightarrow\; \frac{T}{2 R_f C} = \ln\left(\frac{1 + F}{1 - F}\right)
    $$

    代入 $F = \dfrac{R_1}{R_1 + R_2}$（故 $\dfrac{1+F}{1-F} = \dfrac{2R_1 + R_2}{R_2} = 1 + \dfrac{2R_1}{R_2}$），即得方波振荡周期：

    $$
    T = 2 R_f C \ln\left(\frac{1 + F}{1 - F}\right) = 2 R_f C \ln\left(1 + \frac{2R_1}{R_2}\right)
    $$

- **占空比可调改进**：在 $R_f$ 支路中利用两只反向并联二极管与电位器分离充电电阻 $R_{f1}$ 和放电电阻 $R_{f2}$，即可独立调节高/低电平持续时间。

### 3. 三角波与锯齿波发生电路

<figure class="ed-figure" markdown="span">
  ![图 10-8 同相滞回比较器与反相积分器闭环构成的方波—三角波发生电路](../../assets/analog/a10-square-tri-gen.svg)
  <figcaption>图 10-8 同相滞回比较器与反相积分器闭环构成的方波—三角波发生电路</figcaption>
</figure>

- **三角波发生器**：将**同相输入滞回比较器**（$A_1$，输出方波 $v_{o1} = \pm V_Z$）与**反相积分电路**（$A_2$，输入电阻 $R$、积分电容 $C$，输出三角波 $v_{o2}$）首尾闭环连接。
    - **阈值计算**：比较器 $A_1$ 反相端接地（$v_{-1} = 0$），同相端由 $R_1$ 接 $v_{o2}$、$R_2$ 接 $v_{o1}$，翻转条件 $v_{+1} = 0 \implies \frac{v_{o2}}{R_1} + \frac{v_{o1}}{R_2} = 0$，得三角波峰峰值翻转点：

        $$
        V_{TH,TL} = \pm \frac{R_1}{R_2} V_Z \qquad (\text{须 } R_1 < R_2 \text{ 防止积分器饱和})
        $$

    - **周期完整推导**：在半周期 $0 \le t \le T/2$ 内，设方波输出恒为 $v_{o1} = -V_Z$，反相积分器输出从下阈值 $-\dfrac{R_1}{R_2}V_Z$ 线性上升至上阈值 $+\dfrac{R_1}{R_2}V_Z$：

        $$
        v_{o2}(t) = v_{o2}(0) - \frac{1}{RC}\int_0^t (-V_Z)\,\mathrm{d}t = -\frac{R_1}{R_2}V_Z + \frac{V_Z}{RC} t
        $$

        令 $t = \dfrac{T}{2}$ 时 $v_{o2}(T/2) = +\dfrac{R_1}{R_2}V_Z$：

        $$
        \frac{V_Z}{RC}\cdot\frac{T}{2} = \frac{2R_1}{R_2}V_Z \;\Longrightarrow\; T = \frac{4 R_1}{R_2} R C, \qquad f_0 = \frac{1}{T} = \frac{R_2}{4 R_1 R C}
        $$

- **锯齿波发生器**：在反相积分器输入端引入二极管分流支路，使正向积分时间常数 $R_a C$ 与反向积分时间常数 $R_b C$ 相差悬殊（例如 $R_a \gg R_b$），三角波的一侧变为急剧回扫，即得线性锯齿波。

---

## 典型解题思路与分析步骤

1. **有源滤波器快速辨识与求解**：
    - 先用“**高低频极端法**”（$f \to 0$ 电容开路，$f \to \infty$ 电容短路）秒判 LPF / HPF / BPF / BSF 类型。
    - 利用理想运放“虚短、虚断”对独立节点列写 $s$ 域 KCL 方程，化为二阶标准分母 $s^2 + \frac{\omega_0}{Q}s + \omega_0^2$，直接读出 $\omega_0$ 与 $Q$。
2. **正弦波振荡电路能否起振的判定（重点常考）**：
    - **第一步（查直流通路）**：确认晶体管或运放具有正常直流偏置，能处于放大区。
    - **第二步（查交流通路）**：画交流等效电路（电源、大电容短路，高频扼流圈开路），核对是否具备选频网络与反馈闭环。
    - **第三步（判相位平衡）**：LC 三点式直接套口诀**“射同余异”**；变压器或 RC 电路采用**瞬时极性法**（断开反馈环路，假设输入端瞬时极性为“$+$”，逐级推演至反馈输出端，若回到断开点与原假设同相即为正反馈，满足相位平衡）。
    - **第四步（核幅值条件）**：核算 $\lvert \dot{A}\dot{F} \rvert > 1$（如文氏电桥 $A_v > 3$）。
3. **滞回比较器与非正弦振荡通用求解**：
    - 确定输出高低限幅电平（$V_{OH}, V_{OL}$ 或 $\pm V_Z$） $\to$ 令 $v_+ = v_-$ 求翻转阈值 $V_{TH}, V_{TL}$ $\to$ 方波用一阶三要素指数公式、三角波用线性斜率 $\Delta t = \frac{C \Delta v}{I}$ 求周期 $T$。

**典型例题速演**：已知反相输入方波发生器中输出限幅电压 $\pm V_Z = \pm 6\text{ V}$，同相正反馈电阻 $R_1 = 10\text{ k}\Omega$、$R_2 = 10\text{ k}\Omega$，充放电支路 $R_f = 20\text{ k}\Omega$、$C = 0.05\,\mu\text{F}$。求滞回阈值 $V_{TH}, V_{TL}$ 及方波振荡频率 $f_0$。

- **解**：
    1. 正反馈系数 $F = \frac{R_1}{R_1 + R_2} = \frac{10}{10 + 10} = 0.5$，故上下阈值电压为：

        $$
        V_{TH} = +F V_Z = +3\text{ V}, \qquad V_{TL} = -F V_Z = -3\text{ V}, \qquad \Delta V_T = 6\text{ V}
        $$

    2. 时间常数 $\tau = R_f C = 20\times 10^3 \times 0.05\times 10^{-6} = 1\text{ ms}$，代入周期公式：

        $$
        T = 2 R_f C \ln\left(1 + \frac{2R_1}{R_2}\right) = 2 \times 1\text{ ms} \times \ln 3 \approx 2.197\text{ ms}
        $$

    3. 振荡频率 $f_0 = \frac{1}{T} \approx 455\text{ Hz}$。

!!! warning "高频易错点"
    1. **Sallen-Key 二阶滤波增益上限**：等元件 Sallen-Key 低通/高通中 $Q = \frac{1}{3 - A_{vp}}$，通带增益**必须严格小于 $3$**，等于或大于 $3$ 会自激振荡，不能当作滤波器工作。
    2. **多级巴特沃斯级联误区**：两节相同的二阶巴特沃斯（$Q=0.707$）直接级联，得到的**不是**四阶巴特沃斯（总 $-3\text{ dB}$ 带宽会缩窄）；四阶巴特沃斯必须分别查表配置不同的 $Q_1 = 0.541$ 与 $Q_2 = 1.307$。
    3. **文氏电桥起振与平衡混淆**：起振需要 $A_v > 3$（$R_f > 2R_1$），稳态等幅维持时 $A_v = 3$；若误将选频网络接在反相端或放大器接成反相比例，则变为负反馈无法起振。
    4. **LC 三点式漏画交流通路**：判定“射同余异”前必须先画**交流等效电路**（旁路电容短路、供电电源接地），切勿把耦合大电容或电源滤波电容误认为谐振电抗。
    5. **石英晶体感性区间记反**：晶体只在**极其狭窄的 $f_s < f < f_p$ 之间呈感性**，低于 $f_s$ 或高于 $f_p$ 均呈容性；并联型晶振必须落在该区间内。
    6. **三角波发生器比较器组态接错**：因反相积分器已引入一次 $180^\circ$ 倒相，与其闭环级联的滞回比较器必须是**同相输入滞回比较器**（否则整体构成负反馈无法振荡），且电阻须满足 $R_1 < R_2$。

---

## 本章核心公式速查

| 主题 | 核心公式 | 关键条件与说明 |
| :--- | :--- | :--- |
| **一阶/等值二阶 RC 特征频率** | $\omega_0 = \frac{1}{RC}, \quad f_0 = \frac{1}{2\pi RC}$ | 一阶 LPF/HPF、等元件 Sallen-Key |
| **等元件 Sallen-Key 品质因数** | $Q = \frac{1}{3 - A_{vp}}, \quad A_{vp} = 1 + \frac{R_f}{R_1}$ | 稳定条件 $A_{vp} < 3$；巴特沃斯 $A_{vp} \approx 1.586$ |
| **二阶带通通频带** | $BW = f_H - f_L = \frac{f_0}{Q}$ | $Q$ 越高，选频通带越窄 |
| **开关电容等效电阻与 $\omega_0$** | $R_{\text{eq}} = \frac{1}{f_c C_S}, \quad \omega_0 = f_c \frac{C_S}{C}$ | 时钟频率 $f_c \gg f_{\text{signal}}$ |
| **正弦波振荡平衡条件** | $\lvert \dot{A}\dot{F} \rvert = 1, \quad \varphi_A + \varphi_F = 2n\pi$ | 起振须满足 $\lvert \dot{A}\dot{F} \rvert > 1$ |
| **文氏电桥频率与起振条件** | $f_0 = \frac{1}{2\pi RC}, \quad A_v = 1 + \frac{R_f}{R_1} > 3$ | 谐振点 $\dot{F}(j\omega_0) = \frac{1}{3}$，$\varphi_F = 0^\circ$ |
| **电容三点式（考毕兹）频率** | $f_0 = \frac{1}{2\pi\sqrt{L \frac{C_1 C_2}{C_1 + C_2}}}$ | 相位判据：“射同余异” |
| **滞回比较器阈值（$V_{\text{REF}}=0$）** | $V_{TH,TL} = \pm \frac{R_1}{R_1 + R_2} V_Z, \quad \Delta V_T = \frac{2R_1}{R_1+R_2}V_Z$ | 反相输入滞回比较器（对称限幅 $\pm V_Z$） |
| **方波滞回振荡器周期** | $T = 2 R_f C \ln\left(1 + \frac{2R_1}{R_2}\right)$ | 电容在 $\pm F V_Z$ 间指数充放电 |
| **三角波发生器周期与幅值** | $T = \frac{4 R_1}{R_2} R C, \quad V_{om} = \frac{R_1}{R_2} V_Z$ | 同相滞回 + 反相积分，须 $R_1 < R_2$ |
