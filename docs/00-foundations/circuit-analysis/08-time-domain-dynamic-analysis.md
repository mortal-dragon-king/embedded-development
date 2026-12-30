# 第8章 动态电路的时域分析

!!! abstract "本章定位与核心脉络"
    本章是《电路分析》从**静态代数分析**跃升到**动态微积分分析**的核心章节。全章在时间域内研究电路因**换路**引发的**过渡过程（暂态过程）**，以一阶 RC/RL 电路为主线，并延伸至二阶 RLC 振荡电路的阻尼特性分析。

    - **核心主线**：动态微分方程与换路定则（求 $0_+$ 初值） $\rightarrow$ 一阶零输入 / 零状态 / 全响应 $\rightarrow$ 时间常数 $\tau$ 与**三要素法** $\rightarrow$ 奇异函数（阶跃响应 $s(t)$、冲激响应 $h(t)$） $\rightarrow$ 正弦激励暂态与合闸角 $\rightarrow$ 二阶 RLC 过阻尼 / 临界阻尼 / 欠阻尼分析。
    - **工程与后续衔接**：三要素法与时间常数 $\tau$ 是硬件复位电路、RC 滤波、PWM 响应估算的日常工具；阶跃与冲激响应是《信号与系统》卷积积分与拉普拉斯 $s$ 域分析（第15章）的直接前导；正弦暂态的繁琐推导引出了第9章**相量法**。

---

## 8.1 动态电路的方程及其初始条件

### 8.1.1 过渡过程与换路

- **过渡过程（暂态过程）**：动态电路从一种旧稳定状态进入另一种新稳定状态所经历的中间过程。
    - **外因（换路）**：开关通断、电源接入/切除或元件参数突变等电路条件的骤然改变。
    - **内因（储能元件）**：电容电场能 $W_C = \frac{1}{2}Cu_C^2$ 与电感磁场能 $W_L = \frac{1}{2}Li_L^2$ 不能发生跃变（否则瞬时功率 $p = \mathrm{d}W/\mathrm{d}t \to \infty$），响应必须经历渐变过程；纯电阻电路无储能内因，无过渡过程。
- **状态变量与时间点划分**：以换路时刻为 $t = 0$，区分换路前最后瞬时 $0_-$ 与换路后第一瞬时 $0_+$。
    - 电容电压 $u_C$ 和电感电流 $i_L$ 决定了电路的储能状态，称为**状态变量**。
    - $u_C(0_-)$、$i_L(0_-)$ 为**原始状态**（全为零称为**零状态电路**）；$u_C(0_+)$、$i_L(0_+)$ 为**初始状态**。

### 8.1.2 动态电路的方程及其经典解法

含 $n$ 个独立动态元件的线性时不变电路可列写为 $n$ 阶线性常系数微分方程（以 RLC 串联电路为例，对 $u_C(t)$ 有 $LC\frac{\mathrm{d}^2 u_C}{\mathrm{d}t^2} + RC\frac{\mathrm{d}u_C}{\mathrm{d}t} + u_C = u_S(t)$）：

$$
a_n \frac{\mathrm{d}^n y(t)}{\mathrm{d}t^n} + a_{n-1} \frac{\mathrm{d}^{n-1} y(t)}{\mathrm{d}t^{n-1}} + \dots + a_1 \frac{\mathrm{d}y(t)}{\mathrm{d}t} + a_0 y(t) = f(t) \qquad (t \ge 0_+)
$$

其**完全解**由齐次方程通解（自由分量）与非齐次方程特解（强制分量）叠加而成：

$$
y(t) = y_h(t) + y_p(t)
$$

1. **求通解 $y_h(t)$**：由特征方程 $a_n s^n + \dots + a_1 s + a_0 = 0$ 解出特征根（固有频率）$s_1, \dots, s_n$。单根时 $y_h(t) = \sum_{k=1}^{n} A_k e^{s_k t}$，积分常数 $A_k$ 由 $t=0_+$ 的完整初始条件在完全解中确定。
2. **求特解 $y_p(t)$**：特解形式与激励 $f(t)$ 同形，用待定系数法代入原方程求系数：

| 激励 $f(t)$ 形式 | 特解 $y_p(t)$ 试探形式 |
| :--- | :--- |
| 常数（直流） | $Q_0$ |
| $B\cos(\omega t + \theta)$ | $Q_1\cos(\omega t + Q_0)$ 或 $Q_1\cos\omega t + Q_2\sin\omega t$ |
| $e^{\alpha t}$ | $\alpha \ne s_k$ 时取 $Q_0 e^{\alpha t}$；$\alpha$ 为单特征根取 $(Q_1 t + Q_0)e^{\alpha t}$ |
| $t^m$ | $Q_m t^m + Q_{m-1} t^{m-1} + \dots + Q_1 t + Q_0$ |

### 8.1.3 换路定则（严格积分证明）与电路初始值的求解

对电容和电感的积分 VCR 在换路极短区间 $[0_-, 0_+]$ 上积分：

$$
u_C(0_+) = u_C(0_-) + \frac{1}{C}\int_{0_-}^{0_+} i_C(t)\,\mathrm{d}t, \qquad i_L(0_+) = i_L(0_-) + \frac{1}{L}\int_{0_-}^{0_+} u_L(t)\,\mathrm{d}t
$$

- **电容**：当电容电流 $i_C(t)$ 为**有限值**（不含冲激函数 $\delta(t)$）时，无穷小区间上的定积分 $\int_{0_-}^{0_+} i_C(t)\,\mathrm{d}t = 0$，故换路瞬间端电压保持不变：

$$
u_C(0_+) = u_C(0_-)
$$

- **电感**：当电感电压 $u_L(t)$ 为**有限值**（不含冲激函数 $\delta(t)$）时，定积分 $\int_{0_-}^{0_+} u_L(t)\,\mathrm{d}t = 0$，故换路瞬间电流保持不变：

$$
i_L(0_+) = i_L(0_-)
$$

> **初始条件求解三步法**：
> 1. **画 $0_-$ 等效电路**：换路前为直流稳态时，**电容开路、电感短路**，求出 $u_C(0_-)$、$i_L(0_-)$；
> 2. **用换路定则**：直接确定**独立初始条件** $u_C(0_+)$、$i_L(0_+)$；
> 3. **画 $0_+$ 等效电路**：依据替代定理，电容用电压为 $u_C(0_+)$ 的电压源替代（零状态时为**短路**），电感用电流为 $i_L(0_+)$ 的电流源替代（零状态时为**开路**），独立源取 $t=0_+$ 瞬时值，按纯电阻电路求出所有**非独立初始条件**（如 $i_C(0_+)$、$u_L(0_+)$ 等）。若为二阶电路，再由 VCR 得一阶导数初值：
>
> $$
> \left.\frac{\mathrm{d}u_C}{\mathrm{d}t}\right|_{0_+} = \frac{i_C(0_+)}{C}, \qquad \left.\frac{\mathrm{d}i_L}{\mathrm{d}t}\right|_{0_+} = \frac{u_L(0_+)}{L}
> $$

---

## 8.2 一阶电路的零输入响应与时间常数 $\tau$

<figure class="ed-figure" markdown="span">
  ![图 8-1 一阶 RC 零输入（上，教材图 8-7）与零状态（下，教材图 8-15）换路等效电路演进](../../assets/circuits/ch08/ct08-01-rc-zir-zsr.png)
  <figcaption>图 8-1 一阶 RC 零输入放电（上，教材图 8-7）与零状态充电（下，教材图 8-15）的 $0_+$、$t \ge 0_+$ 及直流稳态等效电路</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 8-2 一阶动态电路零输入与零状态指数响应曲线及时间常数 τ 的几何意义](../../assets/circuits/fig08-first-order.svg)
  <figcaption>图 8-2 一阶动态电路零输入与零状态指数响应曲线及时间常数 $\tau$ 的几何意义</figcaption>
</figure>

换路后无外施激励，仅由动态元件**初始储能**引起的响应称为**零输入响应**（自然/固有响应），记为 $y_{\mathrm{zi}}(t)$。

- **典型一阶 RC 放电电路微分方程严格求解**（图 8-1 上，$u_C(0_+) = U_0$）：
    1. 换路后（$t \ge 0_+$）由 KVL 与 VCR $i_C = C\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$ 列一阶齐次微分方程：

    $$
    u_C + R i_C = 0 \;\Longrightarrow\; RC\frac{\mathrm{d}u_C}{\mathrm{d}t} + u_C = 0
    $$

    2. 特征方程 $RCs + 1 = 0 \implies s = -\dfrac{1}{RC} = -\dfrac{1}{\tau}$，通解 $u_C(t) = A e^{-t/\tau}$；代入初值 $u_C(0_+) = A = U_0$，立得：

    $$
    u_C(t) = U_0 e^{-t/\tau}, \qquad i_C(t) = C\frac{\mathrm{d}u_C}{\mathrm{d}t} = -\frac{U_0}{R} e^{-t/\tau}, \qquad \tau = RC
    $$

- **典型一阶 RL 放电电路**（对偶列 $L\dfrac{\mathrm{d}i_L}{\mathrm{d}t} + R i_L = 0$，$i_L(0_+) = I_0$）：

$$
i_L(t) = I_0 e^{-t/\tau}, \qquad u_L(t) = L\frac{\mathrm{d}i_L}{\mathrm{d}t} = -RI_0 e^{-t/\tau}, \qquad \tau = \frac{L}{R}
$$

- **一般一阶无源网络的统一形式与时间常数 $\tau$**：

$$
y_{\mathrm{zi}}(t) = y_{\mathrm{zi}}(0_+) e^{-t/\tau} \quad (t \ge 0_+), \qquad s = -\frac{1}{\tau}
$$

其中 $\tau = R_{\mathrm{eq}}C$（一阶 RC）或 $\tau = L/R_{\mathrm{eq}}$（一阶 RL），$R_{\mathrm{eq}}$ 为换路后从储能元件端口看入的**戴维宁/诺顿等效电阻**。

- **$\tau$ 的物理、几何意义与衰减进度**：
    - $\tau$ 具有时间量纲（$\mathrm{s}$），决定过渡过程快慢：$\tau$ 越大，衰减越慢；$\tau$ 越小，衰减越快。
    - 几何上，$\tau$ 等于指数衰减曲线上任一点切线的**次切距**（从该点按当前斜率直线下降至零所需时间）。
    - 能量守恒：零输入放电全程电阻消耗的总热量 $\int_{0_+}^{\infty} R i^2\,\mathrm{d}t$ 严格等于电容初始储能 $\frac{1}{2}CU_0^2$ 或电感初始储能 $\frac{1}{2}LI_0^2$。

| 时刻 $t$ | $0_+$ | $\tau$ | $2\tau$ | $3\tau$ | $4\tau$ | $5\tau$ | $\infty$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **衰减余量 $e^{-t/\tau}$** | $100\%$ | **$36.8\%$** | $13.5\%$ | $5.0\%$ | $1.8\%$ | **$0.7\%$** | $0\%$ |
| **充电进度 $1 - e^{-t/\tau}$** | $0\%$ | **$63.2\%$** | $86.5\%$ | $95.0\%$ | $98.2\%$ | **$99.3\%$** | $100\%$ |

> 工程上通常认为经过 **$3\tau \sim 5\tau$** 后，过渡过程基本结束。

---

## 8.3 一阶电路的零状态响应

原始储能为零（$u_C(0_-)=0$ 或 $i_L(0_-)=0$），仅由 $t \ge 0_+$ **外施激励**引起的响应称为**零状态响应**，记为 $y_{\mathrm{zs}}(t)$。

- **直流激励典型 RC 充电电路微分方程求解**（图 8-1 下，$u_C(0_+) = 0$）：
    由 KVL 列非齐次方程 $RC\dfrac{\mathrm{d}u_C}{\mathrm{d}t} + u_C = U_S$。齐次通解 $u_{Ch} = A e^{-t/\tau}$，直流特解 $u_{Cp} = U_S$，故 $u_C(t) = A e^{-t/\tau} + U_S$；代入 $u_C(0_+) = A + U_S = 0 \implies A = -U_S$，即得：

    $$
    u_C(t) = U_S\left(1 - e^{-t/\tau}\right), \qquad i_C(t) = C\frac{\mathrm{d}u_C}{\mathrm{d}t} = \frac{U_S}{R} e^{-t/\tau}, \qquad \tau = RC
    $$

- **直流激励典型 RL 建流电路**（对偶接通直流电流源 $I_S$）：

$$
i_L(t) = I_S\left(1 - e^{-t/\tau}\right), \qquad u_L(t) = R I_S e^{-t/\tau}, \qquad \tau = \frac{L}{R}
$$

- **直流充电能量分配严格积分证明（50% 效率规律）**：恒压源 $U_S$ 对零状态 RC 电路充电至稳态，分别对功率积分计算电源供给总能 $W_S$、电阻耗能 $W_R$ 与电容储能 $W_C$：

    $$
    W_S = \int_0^\infty U_S i_C(t)\,\mathrm{d}t = \frac{U_S^2}{R}\int_0^\infty e^{-t/(RC)}\,\mathrm{d}t = \frac{U_S^2}{R}\cdot RC = C U_S^2
    $$

    $$
    W_R = \int_0^\infty R i_C^2(t)\,\mathrm{d}t = \frac{U_S^2}{R}\int_0^\infty e^{-2t/(RC)}\,\mathrm{d}t = \frac{U_S^2}{R}\cdot\frac{RC}{2} = \frac{1}{2} C U_S^2, \qquad W_C = \frac{1}{2} C U_S^2
    $$

    因此 $\eta = \dfrac{W_C}{W_S} = 50\%$——**与 $R$、$C$ 数值无关，直流恒压阶跃充电效率恒为 $50\%$**。
- **核心系统性质**：线性时不变电路的**零状态响应**对外部激励满足**线性性（齐次性 + 可加性）**与**时不变性**（激励延迟 $t_0$，零状态响应同样延迟 $t_0$）。

---

## 8.4 一阶电路的全响应与三要素法

<figure class="ed-figure" markdown="span">
  ![图 8-3 线性动态电路各种响应关系框图（上，教材图 8-24）与一般一阶电路戴维宁/诺顿全响应求解用图（下，教材图 8-25）](../../assets/circuits/ch08/ct08-02-response-relations.png)
  <figcaption>图 8-3 线性动态电路全响应双分解关系框图（上，教材图 8-24）与一般一阶电路降阶求解用图（下，教材图 8-25）</figcaption>
</figure>

### 全响应的两种分解视角

外施激励与初始储能共同作用下产生的响应称为**全响应**。以有初始电压 $U_0$ 的 RC 电路接通直流源 $U_S$ 为例：

$$
u_C(t) = \underbrace{(U_0 - U_S)e^{-t/\tau}}_{\text{自由（暂态）分量 } y_h} + \underbrace{U_S}_{\text{强制（稳态）分量 } y_p} = \underbrace{U_0 e^{-t/\tau}}_{\text{零输入响应 } y_{\mathrm{zi}}} + \underbrace{U_S(1 - e^{-t/\tau})}_{\text{零状态响应 } y_{\mathrm{zs}}} \qquad (t \ge 0_+)
$$

| 分解方式 | 组成部分 | 物理/数学含义 | 特点与适用场景 |
| :--- | :--- | :--- | :--- |
| **自由 + 强制** | $y_h(t) + y_p(t)$ | 微分方程通解 + 特解；反映“暂态过渡 + 新稳态” | 直观体现过渡过程长短与最终稳态；直流/正弦激励下 $y_p$ 称**稳态分量** |
| **零输入 + 零状态** | $y_{\mathrm{zi}}(t) + y_{\mathrm{zs}}(t)$ | 初始储能单独作用 + 外部激励单独作用（**动态电路叠加定理**） | 清晰分离内因与外因；复杂时变/分段信号叠加分析时极其高效 |

### 一阶电路三要素法（严格推导与核心公式）

对任意一阶线性时不变电路（图 8-3 下），任意支路响应 $y(t)$ 均满足标准一阶线性微分方程：

$$
a_1 \frac{\mathrm{d}y(t)}{\mathrm{d}t} + a_0 y(t) = f(t) \qquad (t \ge 0_+)
$$

1. 齐次特征方程 $a_1 s + a_0 = 0 \implies s = -\dfrac{a_0}{a_1} = -\dfrac{1}{\tau}$（定义时间常数 $\tau = \dfrac{a_1}{a_0}$），齐次通解为 $y_h(t) = A e^{-t/\tau}$；
2. 设非齐次方程特解（强制分量）为 $y_p(t)$，则全响应为 $y(t) = A e^{-t/\tau} + y_p(t)$；
3. 令 $t = 0_+$ 代入初值 $y(0_+)$ 定出积分常数：$y(0_+) = A + y_p(0_+) \implies A = y(0_+) - y_p(0_+)$，即严格推出**广义三要素公式**：

$$
y(t) = y_p(t) + \left[y(0_+) - y_p(0_+)\right] e^{-t/\tau} \qquad (t \ge 0_+)
$$

4. 当换路后外施激励均为**直流电源**（或零输入）时，强制分量即为常数稳态值 $y_p(t) \equiv y(\infty)$，立得最常用的**直流三要素公式**：

$$
y(t) = y(\infty) + \left[y(0_+) - y(\infty)\right] e^{-t/\tau} \qquad (t \ge 0_+)
$$

**三个要素的求法**：
1. **初始值 $y(0_+)$**：由换路定则与 $0_+$ 等效电路求得；
2. **稳态值 $y(\infty)$**：由 $t \to \infty$ 换路后直流稳态电路（电容开路、电感短路）求得（零输入时 $y(\infty) = 0$）；
3. **时间常数 $\tau$**：由换路后电路将独立源置零，从动态元件两端求等效电阻 $R_{\mathrm{eq}}$，得 $\tau = R_{\mathrm{eq}}C$ 或 $\tau = L/R_{\mathrm{eq}}$。

### 一阶电路三种响应对比汇总（直流激励）

| 响应类型 | 初始状态 | 外施激励 | 电容电压 $u_C(t)$（$t \ge 0_+$） | 电感电流 $i_L(t)$（$t \ge 0_+$） | 稳态值 $y(\infty)$ |
| :--- | :---: | :---: | :--- | :--- | :---: |
| **零输入响应** | 非零 | 零 | $u_C(0_+)e^{-t/\tau}$ | $i_L(0_+)e^{-t/\tau}$ | $0$ |
| **零状态响应** | 零 | 非零 | $u_C(\infty)\left(1 - e^{-t/\tau}\right)$ | $i_L(\infty)\left(1 - e^{-t/\tau}\right)$ | $U_{\mathrm{oc}}$ 或 $I_{\mathrm{sc}}$ |
| **全响应** | 非零 | 非零 | $u_C(\infty) + [u_C(0_+) - u_C(\infty)]e^{-t/\tau}$ | $i_L(\infty) + [i_L(0_+) - i_L(\infty)]e^{-t/\tau}$ | $U_{\mathrm{oc}}$ 或 $I_{\mathrm{sc}}$ |

---

## 8.5 一阶电路的阶跃响应

<figure class="ed-figure" markdown="span">
  ![图 8-4 阶跃函数（上，教材图 8-29）与由窄脉冲演变到单位冲激函数 δ(t)（下，教材图 8-40）](../../assets/circuits/ch08/ct08-03-step-impulse-def.png)
  <figcaption>图 8-4 阶跃函数及其延时/倍乘形式（上，教材图 8-29）与由矩形脉冲取极限定义冲激函数 $\delta(t)$（下，教材图 8-40）</figcaption>
</figure>

### 8.5.1 阶跃函数与信号分解

- **单位阶跃函数 $\varepsilon(t)$**（开关函数）与**延时阶跃 $\varepsilon(t - t_0)$**：

$$
\varepsilon(t) = \begin{cases} 0, & t \le 0_- \\ 1, & t \ge 0_+ \end{cases}, \qquad \varepsilon(t - t_0) = \begin{cases} 0, & t \le t_{0-} \\ 1, & t \ge t_{0+} \end{cases}
$$

- **核心用途**：
    1. **表示开关动作**：直流源 $U_S$ 在 $t = 0$ 接入等效为阶跃源 $U_S\varepsilon(t)$；
    2. **分解分段常量信号**：幅值为 $A$、起止时刻为 $[t_1, t_2]$ 的矩形脉冲可表示为 $f(t) = A\left[\varepsilon(t - t_1) - \varepsilon(t - t_2)\right]$。

### 8.5.2 阶跃响应 $s(t)$ 及其应用

- **定义**：电路在单位阶跃电压 $\varepsilon(t)$ 或单位阶跃电流 $\varepsilon(t)$ 激励下的**零状态响应**，记为 $s(t)$。求解等价于 $1\,\mathrm{V}$ 或 $1\,\mathrm{A}$ 直流源在 $t=0$ 接入电路的零状态响应，直接用三要素法求得并乘以 $\varepsilon(t)$。
- **典型 RC 串联电容电压阶跃响应**：$s(t) = \left(1 - e^{-t/(RC)}\right)\varepsilon(t)$。
- **分段常量激励求解两法**：
    1. **信号分解叠加法（推荐）**：先将激励拆成延时阶跃之和 $\sum A_k\varepsilon(t-t_k)$，再利用零状态响应的**线性性与时不变性**直接写出 $y_{\mathrm{zs}}(t) = \sum A_k s(t - t_k)$；若有初始储能，再叠加上 $y_{\mathrm{zi}}(t)$。
    2. **按序换路分区间法**：按每个时间节点分段求解，前一段终值作为下一段换路原始状态 $u_C(t_{k-})$、$i_L(t_{k-})$，物理图像直观。

---

## 8.6 一阶电路的冲激响应

### 8.6.1 冲激函数 $\delta(t)$

单位冲激函数 $\delta(t)$（狄拉克函数）是宽度 $\Delta \to 0$、高度 $1/\Delta \to \infty$、面积（强度）恒为 $1$ 的极限窄脉冲：

$$
\delta(t) = 0 \;\; (t \ne 0), \qquad \int_{-\infty}^{+\infty} \delta(t)\,\mathrm{d}t = 1
$$

- **微积分关系**：$\delta(t) = \dfrac{\mathrm{d}\varepsilon(t)}{\mathrm{d}t}$，$\;\varepsilon(t) = \displaystyle\int_{-\infty}^{t} \delta(t')\,\mathrm{d}t'$。
- **筛分（采样）性质**：

$$
f(t)\delta(t - t_0) = f(t_0)\delta(t - t_0), \qquad \int_{-\infty}^{+\infty} f(t)\delta(t - t_0)\,\mathrm{d}t = f(t_0)
$$

- **冲激源引起状态跃变**：单位冲激电流 $\delta(t)$（强度 $1\,\mathrm{C}$）注入电容，使 $u_C$ 在 $t=0$ 跃变 $\Delta u_C = \frac{1}{C}$；单位冲激电压 $\delta(t)$（强度 $1\,\mathrm{Wb}$）施加电感，使 $i_L$ 在 $t=0$ 跃变 $\Delta i_L = \frac{1}{L}$。此时**换路定则失效**（因不再满足电流/电压有限条件）。

### 8.6.2 冲激响应 $h(t)$（两阶段严格推导）与阶跃响应的关系

<figure class="ed-figure" markdown="span">
  ![图 8-5 一阶 RC 并联电路冲激响应与波形（上、中，教材图 8-45 & 图 8-46）及一阶 RL 串联冲激响应（下，教材图 8-47）](../../assets/circuits/ch08/ct08-04-impulse-rc-rl.png)
  <figcaption>图 8-5 单位冲激激励下的一阶 RC 并联电路及波形（上、中，教材图 8-45、8-46）与一阶 RL 串联电路两阶段等效（下，教材图 8-47）</figcaption>
</figure>

**定义**：电路在单位冲激激励 $\delta(t)$ 下的**零状态响应**，记为 $h(t)$。以单位冲激电流 $\delta(t)$ 激励一阶 RC 并联电路（图 8-5 上）为例作两阶段严格推导：

1. **$0_- \to 0_+$ 充电跃变阶段**：若冲激电流流过电阻 $R$，电阻两端必产生冲激电压，进而在电容两端也产生冲激电压导致 $i_C = C\mathrm{d}u_C/\mathrm{d}t$ 为冲激偶，与 KCL 矛盾；故冲激电流必**全部流入电容**（零态电容对冲激瞬时等效短路）。对电容积分 VCR 在 $[0_-, 0_+]$ 积分：

    $$
    u_C(0_+) = u_C(0_-) + \frac{1}{C}\int_{0_-}^{0_+} \delta(t)\,\mathrm{d}t = 0 + \frac{1}{C} = \frac{1}{C}
    $$

2. **$t \ge 0_+$ 零输入放电阶段**：$t > 0$ 时 $\delta(t) = 0$，冲激电流源相当于开路，电路退化为初值 $u_C(0_+) = \dfrac{1}{C}$ 的 RC 零输入响应，故全时间域（$t \ge 0_-$）电容电压与电流冲激响应为（由乘积求导法则及 $f(t)\delta(t) = f(0)\delta(t)$）：

    $$
    h_u(t) = u_C(t) = \frac{1}{C}e^{-t/(RC)}\varepsilon(t)
    $$

    $$
    h_i(t) = i_C(t) = C\frac{\mathrm{d}}{\mathrm{d}t}\left[\frac{1}{C}e^{-t/(RC)}\varepsilon(t)\right] = e^{-t/(RC)}\delta(t) - \frac{1}{RC}e^{-t/(RC)}\varepsilon(t) = \delta(t) - \frac{1}{RC}e^{-t/(RC)}\varepsilon(t)
    $$

3. **对偶结果（单位冲激电压激励 RL 串联电路，图 8-5 下）**：

    $$
    h_i(t) = i_L(t) = \frac{1}{L}e^{-Rt/L}\varepsilon(t), \qquad h_u(t) = u_L(t) = \delta(t) - \frac{R}{L}e^{-Rt/L}\varepsilon(t)
    $$

- **捷径——与阶跃响应的互推关系**（线性时不变电路普遍成立）：

$$
h(t) = \frac{\mathrm{d}s(t)}{\mathrm{d}t}, \qquad s(t) = \int_{-\infty}^{t} h(t')\,\mathrm{d}t'
$$

---

## 8.7 正弦激励下一阶电路的全响应

设初始电流 $i_L(0_-) = I_0$ 的 RL 串联电路在 $t = 0$ 接通正弦电压源 $u_S(t) = U_m\cos(\omega t + \psi_u)$（$\psi_u$ 为**合闸角**），令阻抗角 $\varphi = \arctan(\omega L / R)$，全响应为：

$$
i_L(t) = \underbrace{\left[I_0 - \frac{U_m}{\sqrt{R^2 + (\omega L)^2}}\cos(\psi_u - \varphi)\right] e^{-\frac{R}{L}t}}_{\text{自由（暂态）分量 } i_{Lh}(t)} + \underbrace{\frac{U_m}{\sqrt{R^2 + (\omega L)^2}}\cos(\omega t + \psi_u - \varphi)}_{\text{强制（正弦稳态）分量 } i_{Lp}(t)} \qquad (t \ge 0_+)
$$

- **合闸角 $\psi_u$ 的关键工程影响**（以零状态 $I_0 = 0$ 为例）：
    - **无过渡过程条件**：当 $\psi_u - \varphi = \pm \frac{\pi}{2}$ 时，$\cos(\psi_u - \varphi) = 0$，暂态分量为零，电路直接进入正弦稳态。
    - **最恶劣过电流/过电压条件**：当 $\psi_u - \varphi = 0$ 或 $\pi$ 时，暂态分量初值达到最大 $\mp I_m$。若 $\tau$ 很大，约在合闸后**半个周期**处瞬时电流出现峰值，逼近稳态振幅的 $2$ 倍（$i_{L\max} < 2I_m$）。对偶地，一阶 RC 电路可能产生接近 $2U_{Cm}$ 的**过电压**。

---

## 8.8 拓展：二阶 RLC 电路的时域分析（阻尼特性）

<figure class="ed-figure" markdown="span">
  ![图 8-2 二阶串联 RLC 电路零输入响应：过阻尼、临界阻尼与欠阻尼振荡对比](../../assets/circuits/fig08-second-order-rlc.svg)
  <figcaption>图 8-2 二阶串联 RLC 电路零输入响应：过阻尼、临界阻尼与欠阻尼振荡对比</figcaption>
</figure>

以串联 RLC 零输入电路为例（已知 $u_C(0_+)=U_0,\; i_L(0_+)=I_0$），列回路 KVL $u_L + u_R + u_C = 0$ 并代入 $i = i_C = C\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$、$u_L = L\dfrac{\mathrm{d}i}{\mathrm{d}t} = LC\dfrac{\mathrm{d}^2 u_C}{\mathrm{d}t^2}$，即建立标准齐次二阶微分方程：

$$
LC\frac{\mathrm{d}^2 u_C}{\mathrm{d}t^2} + RC\frac{\mathrm{d}u_C}{\mathrm{d}t} + u_C = 0 \;\Longrightarrow\; \frac{\mathrm{d}^2 u_C}{\mathrm{d}t^2} + 2\alpha\frac{\mathrm{d}u_C}{\mathrm{d}t} + \omega_0^2 u_C = 0
$$

令特征方程 $s^2 + 2\alpha s + \omega_0^2 = 0$，求根公式直接给出特征根（定义**衰减系数 $\alpha$** 与**无阻尼固有谐振角频率 $\omega_0$**；对偶地，并联 GLC 电路 $\alpha = \dfrac{1}{2RC}$）：

$$
\alpha = \frac{R}{2L} \quad (\text{串联}), \qquad \omega_0 = \frac{1}{\sqrt{LC}}, \qquad s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}
$$

特别地，当欠阻尼 $0 < \alpha < \omega_0$ 时，记阻尼振荡角频率 $\omega_d = \sqrt{\omega_0^2 - \alpha^2}$，特征根为共轭复根 $s_{1,2} = -\alpha \pm \mathrm{j}\omega_d$。利用欧拉公式 $e^{\pm \mathrm{j}\omega_d t} = \cos\omega_d t \pm \mathrm{j}\sin\omega_d t$ 化简通解：

$$
u_{Ch}(t) = K_1 e^{(-\alpha + \mathrm{j}\omega_d)t} + K_2 e^{(-\alpha - \mathrm{j}\omega_d)t} = e^{-\alpha t}\big[(K_1 + K_2)\cos\omega_d t + \mathrm{j}(K_1 - K_2)\sin\omega_d t\big] = e^{-\alpha t}(A_1\cos\omega_d t + A_2\sin\omega_d t)
$$

特征根性质取决于 $\alpha$ 与 $\omega_0$ 的大小关系（即串联电阻 $R$ 与**临界电阻 $R_c = 2\sqrt{L/C}$** 的比较）：

| 阻尼状态 | 判别条件（串联 RLC） | 特征根 $s_{1,2}$ | 自由分量（通解）形式 $u_{Ch}(t)$ | 物理过程与工程特征 |
| :--- | :--- | :--- | :--- | :--- |
| **过阻尼** | $\alpha > \omega_0$（$R > 2\sqrt{\dfrac{L}{C}}$） | 两个不相等负实根 $s_1, s_2$ | $A_1 e^{s_1 t} + A_2 e^{s_2 t}$ | 非振荡单调衰减（或最多过零一次），响应缓慢，无超调 |
| **临界阻尼** | $\alpha = \omega_0$（$R = 2\sqrt{\dfrac{L}{C}}$） | 两个相等负实根 $s_1 = s_2 = -\alpha$ | $(A_1 + A_2 t)e^{-\alpha t}$ | 过阻尼与振荡的分界；**无振荡条件下衰减最快** |
| **欠阻尼** | $0 < \alpha < \omega_0$（$0 < R < 2\sqrt{\dfrac{L}{C}}$） | 一对共轭复根 $-\alpha \pm \mathrm{j}\omega_d$，其中 $\omega_d = \sqrt{\omega_0^2 - \alpha^2}$ | $e^{-\alpha t}\left(A_1\cos\omega_d t + A_2\sin\omega_d t\right)$ 或 $A e^{-\alpha t}\sin(\omega_d t + \beta)$ | **衰减振荡**（阻尼振荡），有超调与振铃，电/磁场能反复交换并被 $R$ 耗散 |
| **无阻尼**（特例） | $\alpha = 0$（$R = 0$） | 一对纯虚根 $\pm \mathrm{j}\omega_0$ | $A\cos(\omega_0 t + \theta)$ | 等幅正弦振荡，LC 间能量无损往返交换 |

> **二阶全响应**：若外加直流激励，则在对应通解后叠加直流稳态特解 $u_C(\infty)$，再利用 $u_C(0_+)$ 与 $\left.\frac{\mathrm{d}u_C}{\mathrm{d}t}\right|_{0_+} = \frac{i_C(0_+)}{C}$ 联立解出待定常数 $A_1, A_2$。

---

## 典型解题思路与分析步骤

### 思路一：直流激励一阶电路——三要素法标准五步

1. **判断阶数**：确认换路后独立储能元件数是否为 $1$（若含多个可串并联合并的同类元件，先合并；若开关短路/开路将 $L$、$C$ 隔成两个互不耦合的回路，则拆分为两个独立一阶电路分别处理）。
2. **求 $0_-$ 与独立初值**：画 $0_-$ 稳态电路（电容开路、电感短路），得 $u_C(0_-)$ 或 $i_L(0_-)$，由换路定则得 $u_C(0_+)$ 或 $i_L(0_+)$。
3. **求待求量的初值 $y(0_+)$**：画 $0_+$ 替代电路（电容换电压源、电感换电流源），求出目标变量的 $y(0_+)$。
4. **求稳态值 $y(\infty)$ 与时间常数 $\tau$**：画 $t \to \infty$ 稳态电路求 $y(\infty)$；将换路后网络独立源置零，求从储能元件端口看入的 $R_{\mathrm{eq}}$（含受控源时用外加电源法或开路短路法），算 $\tau = R_{\mathrm{eq}}C$ 或 $L/R_{\mathrm{eq}}$。
5. **代公式并核验**：代入 $y(t) = y(\infty) + [y(0_+) - y(\infty)]e^{-t/\tau}$；分别令 $t = 0_+$ 和 $t \to \infty$ 检验是否还原为 $y(0_+)$ 和 $y(\infty)$。

### 思路二：复杂一阶网络的“戴维宁/诺顿降阶 + 替代回代法”

当题目要求电路内部多个支路的响应（尤其是含受控源时），不必对每个变量重复画 $0_+$ 和 $\infty$ 电路：先从 $C$（或 $L$）端口断开，求换路后含源单口网络的 $U_{\mathrm{oc}}$（或 $I_{\mathrm{sc}}$）与 $R_{\mathrm{eq}}$，一步写出状态变量 $u_C(t)$（或 $i_L(t)$），再用电压源 $u_C(t)$（或电流源 $i_L(t)$）替代回原电路，用纯电阻电路法直接求其他所有支路响应。

### 思路三：脉冲与冲激激励电路

- **分段常量脉冲**：先用三要素法求单位阶跃响应 $s(t)$，再把激励分解为延时阶跃组合，直接套用线性与时不变性叠加。
- **冲激激励**：优先先求同电路的阶跃响应 $s(t)$，再按乘积求导法则求 $h(t) = \mathrm{d}s(t)/\mathrm{d}t$，最后按齐次性乘以冲激强度。

---

!!! warning "高频易错点"
    1. **对非状态变量乱用换路定则**：换路定则**只适用于 $u_C$ 和 $i_L$**！电容电流 $i_C$、电感电压 $u_L$ 以及电阻上的电压/电流在 $t=0$ 时刻**均可能发生跃变**，绝不可写 $i_C(0_+) = i_C(0_-)$ 或 $u_L(0_+) = u_L(0_-)$。
    2. **时间常数 $\tau$ 用错拓扑**：求 $R_{\mathrm{eq}}$ 必须基于**换路后（$t \ge 0_+$）**的电路，而非换路前电路；若电路含受控源，置零独立源时**受控源必须保留**，且受控源控制量所在支路（哪怕与电压源并联）不能当作外虚元件删掉。
    3. **求 $h(t) = \mathrm{d}s(t)/\mathrm{d}t$ 漏掉 $\delta(t)$ 项**：对形如 $f(t)\varepsilon(t)$ 的阶跃响应求导必须用乘积法则：

        $$
        \frac{\mathrm{d}}{\mathrm{d}t}\left[f(t)\varepsilon(t)\right] = f'(t)\varepsilon(t) + f(0_+)\delta(t)
        $$

        只有当 $f(0_+) = 0$（响应连续无跳变，如 $u_C$、$i_L$ 的阶跃响应）时，$\delta(t)$ 项系数才为零；对有跳变的 $i_C$、$u_L$ 求导，必然出现 $\delta(t)$ 项！
    4. **含冲激激励时硬套换路定则**：若电容支路流过冲激电流或电感两端出现冲激电压，$u_C(0_+) \ne u_C(0_-)$、$i_L(0_+) \ne i_L(0_-)$，须通过 $\int_{0_-}^{0_+}$ 积分求状态跃变量。
    5. **把直流三要素公式直接套用于正弦或指数激励**：$y(\infty) + [y(0_+) - y(\infty)]e^{-t/\tau}$ 仅适用于**直流激励（及零输入）**；正弦等时变激励必须使用广义三要素公式 $y_p(t) + [y(0_+) - y_p(0_+)]e^{-t/\tau}$。

---

## 本章核心公式速查

| 主题 | 核心公式 | 适用条件 / 备注 |
| :--- | :--- | :--- |
| **换路定则** | $u_C(0_+) = u_C(0_-)$，$\quad i_L(0_+) = i_L(0_-)$ | $i_C$、$u_L$ 为有限值（无冲激） |
| **时间常数 $\tau$** | $\tau_{RC} = R_{\mathrm{eq}}C$，$\quad \tau_{RL} = \dfrac{L}{R_{\mathrm{eq}}}$，$\quad s = -\dfrac{1}{\tau}$ | $R_{\mathrm{eq}}$ 为换路后从动态元件看入的等效电阻 |
| **直流三要素公式** | $y(t) = y(\infty) + \left[y(0_+) - y(\infty)\right]e^{-t/\tau}$ | 直流激励一阶电路任意电压/电流（$t \ge 0_+$） |
| **广义三要素公式** | $y(t) = y_p(t) + \left[y(0_+) - y_p(0_+)\right]e^{-t/\tau}$ | 任意激励一阶电路，$y_p(t)$ 为特解 |
| **全响应双分解** | $y(t) = y_h(t) + y_p(t) = y_{\mathrm{zi}}(t) + y_{\mathrm{zs}}(t)$ | 线性动态电路叠加定理 |
| **奇异函数关系** | $\delta(t) = \dfrac{\mathrm{d}\varepsilon(t)}{\mathrm{d}t}$，$\quad f(t)\delta(t-t_0) = f(t_0)\delta(t-t_0)$ | 导数、积分与筛分性质 |
| **冲激与阶跃响应** | $h(t) = \dfrac{\mathrm{d}s(t)}{\mathrm{d}t}$，$\quad s(t) = \displaystyle\int_{-\infty}^{t} h(t')\,\mathrm{d}t'$ | 线性时不变电路零状态响应 |
| **二阶 RLC 特征根** | $s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}$，$\quad \omega_0 = \dfrac{1}{\sqrt{LC}}$ | 串联 $\alpha = \dfrac{R}{2L}$；并联 $\alpha = \dfrac{1}{2RC}$ |
| **二阶阻尼判据** | 过阻尼 $\alpha > \omega_0$；临界 $\alpha = \omega_0$；欠阻尼 $\alpha < \omega_0$ | 串联临界电阻 $R_c = 2\sqrt{L/C}$；$\omega_d = \sqrt{\omega_0^2-\alpha^2}$ |
