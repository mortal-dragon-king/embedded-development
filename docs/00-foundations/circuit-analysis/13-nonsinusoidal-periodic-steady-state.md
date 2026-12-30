# 第 13 章 非正弦周期信号激励下的稳态电路分析

!!! abstract "本章定位与核心脉络"
    实际电子、通信与电力电子系统中的周期信号（如方波、PWM 脉冲波、三角波、整流输出波形、含谐波畸变的电网电压等）大多是非正弦周期信号。本章将第 4 章的**叠加定理**与第 9–10 章的**正弦稳态相量法**有机结合，建立起分析线性电路在任意非正弦周期激励下稳态响应的通用频域方法，也为第 14 章频率特性与滤波器设计、第 15 章傅里叶/拉普拉斯变换奠定基础。

    **知识演进主线**：非正弦周期信号的傅里叶级数分解与波形对称性 $\rightarrow$ 离散频谱与包络特征 $\rightarrow$ 有效值、平均值与平均功率（正交性导出方均根与同频叠加）$\rightarrow$ 线性电路的谐波叠加法（分频建模、相量求解、时域合成）与谐波滤波效应。

!!! note "教材原 PDF 缺页说明"
    本地《电路分析（第 2 版）》（张小梅、刘岚等编著）PDF 文件**缺失原书 p.328–345**（即第 13 章全部正文、仿真与习题）。本笔记严格依据原书目录（p.VIII）的完整章节结构——**13.1 非正弦周期信号的简谐分量分解（含频谱）**、**13.2 非正弦周期信号的有效值、平均值和平均功率**、**13.3 非正弦周期信号激励下的稳态电路分析**——采用国内高校《电路分析》标准体系与符号规范进行严谨补全。

---

## 13.1 非正弦周期信号的简谐分量分解

### 13.1.1 周期信号的分解（傅里叶级数）

任何满足**狄利克雷（Dirichlet）条件**（在一个周期 $T$ 内绝对可积、仅有有限个极值点与有限个第一类间断点，工程周期电信号均满足）的非正弦周期信号 $f(t) = f(t + T)$，均可展开为直流分量与无穷多个基频整数倍简谐分量的叠加（基波角频率 $\omega_1 = \dfrac{2\pi}{T} = 2\pi f_1$）。

1. **三角形式**

$$
f(t) = a_0 + \sum_{k=1}^{\infty} \left( a_k \cos k\omega_1 t + b_k \sin k\omega_1 t \right)
$$

其中傅里叶系数为（积分区间可取任意一个完整周期 $[t_0, t_0 + T]$，常取 $[0, T]$ 或 $[-T/2, T/2]$）：

$$
a_0 = \frac{1}{T}\int_{t_0}^{t_0+T} f(t)\,\mathrm{d}t, \qquad a_k = \frac{2}{T}\int_{t_0}^{t_0+T} f(t)\cos(k\omega_1 t)\,\mathrm{d}t, \qquad b_k = \frac{2}{T}\int_{t_0}^{t_0+T} f(t)\sin(k\omega_1 t)\,\mathrm{d}t
$$

2. **简谐合并形式**（与相量法余弦基准一致，电路分析最常用）

$$
f(t) = A_0 + \sum_{k=1}^{\infty} A_{km} \cos(k\omega_1 t + \varphi_k) = A_0 + \sum_{k=1}^{\infty} A_{km} \sin(k\omega_1 t + \psi_k)
$$

其中：$A_0 = a_0$ 为**直流分量**；$k = 1$ 为**基波（一次谐波）**；$k \ge 2$ 为**高次谐波**；幅值与相位为：

$$
A_{km} = \sqrt{a_k^2 + b_k^2}, \qquad \varphi_k = \arctan\!\left(\frac{-b_k}{a_k}\right), \qquad \psi_k = \varphi_k + 90^\circ = \arctan\!\left(\frac{a_k}{b_k}\right)
$$

*(相位象限严格由 $a_k = A_{km}\cos\varphi_k,\; b_k = -A_{km}\sin\varphi_k$ 唯一确定。)*

3. **复指数形式**

$$
f(t) = \sum_{k=-\infty}^{+\infty} F_k \mathrm{e}^{\mathrm{j}k\omega_1 t}, \qquad F_k = \frac{1}{T}\int_{t_0}^{t_0+T} f(t)\mathrm{e}^{-\mathrm{j}k\omega_1 t}\,\mathrm{d}t
$$

与三角/余弦形式的对应关系：$F_0 = a_0 = A_0$，$F_k = \dfrac{1}{2}(a_k - \mathrm{j}b_k) = \dfrac{A_{km}}{2}\mathrm{e}^{\mathrm{j}\varphi_k}$，$F_{-k} = F_k^*$（共轭对称）。

4. **波形对称性与谐波分量特征**
   合理选择时间原点 $t = 0$（必要时先减去直流偏置 $C$），利用波形对称性可直接判定为零的系数并大幅缩短积分区间：

| 对称类型 | 数学条件 | 为零的系数 | 所含谐波成分 | 简化后的系数积分公式 |
| :--- | :---: | :---: | :--- | :--- |
| **偶对称（偶函数）** | $f(-t) = f(t)$ | $b_k = 0$ | 直流 + **仅含余弦项** | $a_0 = \dfrac{2}{T}\int_0^{T/2} f(t)\,\mathrm{d}t,\; a_k = \dfrac{4}{T}\int_0^{T/2} f(t)\cos(k\omega_1 t)\,\mathrm{d}t$ |
| **奇对称（奇函数）** | $f(-t) = -f(t)$ | $a_0 = 0,\; a_k = 0$ | 无直流，**仅含正弦项** | $b_k = \dfrac{4}{T}\int_0^{T/2} f(t)\sin(k\omega_1 t)\,\mathrm{d}t$ |
| **半波对称（奇谐函数）** | $f\!\left(t \pm \dfrac{T}{2}\right) = -f(t)$ | $a_0 = 0,\; a_{2n}=b_{2n}=0$ | 无直流、无偶次，**仅含奇次谐波** | $a_k = \dfrac{4}{T}\int_0^{T/2} f(t)\cos(k\omega_1 t)\,\mathrm{d}t,\; b_k = \dfrac{4}{T}\int_0^{T/2} f(t)\sin(k\omega_1 t)\,\mathrm{d}t\;(k\text{ 奇})$ |
| **偶对称 + 半波对称** | 同时满足偶对称与半波对称 | $a_0=0,\; b_k=0,\; a_{2n}=0$ | **仅含奇次余弦项** | $a_k = \dfrac{8}{T}\int_0^{T/4} f(t)\cos(k\omega_1 t)\,\mathrm{d}t\;(k\text{ 奇})$ |
| **奇对称 + 半波对称** | 同时满足奇对称与半波对称 | $a_0=0,\; a_k=0,\; b_{2n}=0$ | **仅含奇次正弦项** | $b_k = \dfrac{8}{T}\int_0^{T/4} f(t)\sin(k\omega_1 t)\,\mathrm{d}t\;(k\text{ 奇})$ |

??? note "教材公式推导：波形对称性简化与周期矩形脉冲（PWM）频谱的严格积分推导"
    1. **半波奇谐对称 $f(t + T/2) = -f(t)$ 为何消除直流与全部偶次谐波**：
       将周期积分 $[0, T]$ 拆为 $[0, T/2]$ 与 $[T/2, T]$，对后段作变量替换 $t = \tau + T/2$（注意 $k\omega_1(T/2) = k\pi$，$\cos(k\omega_1\tau + k\pi) = (-1)^k\cos k\omega_1\tau$）：

    $$
    a_k = \frac{2}{T}\int_0^{T/2} f(t)\cos(k\omega_1 t)\,\mathrm{d}t + \frac{2}{T}\int_0^{T/2} \underbrace{f(\tau + T/2)}_{-f(\tau)}\cdot (-1)^k\cos(k\omega_1\tau)\,\mathrm{d}\tau
    = \frac{2}{T}\bigl[1 - (-1)^k\bigr]\int_0^{T/2} f(t)\cos(k\omega_1 t)\,\mathrm{d}t
    $$

    当 $k$ 为偶数（含 $k=0$）时 $1 - (-1)^k = 0 \implies a_0 = 0,\; a_{2n} = 0$（同理 $b_{2n}=0$）；当 $k$ 为奇数时 $1 - (-1)^k = 2 \implies a_k = \dfrac{4}{T}\int_0^{T/2} f(t)\cos(k\omega_1 t)\,\mathrm{d}t$。偶对称/奇对称同理在 $[-T/2, T/2]$ 上利用奇偶函数积分性质立得。

    2. **周期矩形脉冲复指数傅里叶系数推导**：
       取偶对称原点，一个周期 $[-T/2, T/2]$ 内仅在 $[-\tau/2, \tau/2]$ 上 $f(t) = E$，其余为零：

    $$
    F_k = \frac{1}{T}\int_{-\tau/2}^{\tau/2} E\,\mathrm{e}^{-\mathrm{j}k\omega_1 t}\,\mathrm{d}t
    = \frac{E}{T}\left.\frac{\mathrm{e}^{-\mathrm{j}k\omega_1 t}}{-\mathrm{j}k\omega_1}\right|_{-\tau/2}^{\tau/2}
    = \frac{E}{T}\cdot\frac{\mathrm{e}^{\mathrm{j}k\omega_1\tau/2} - \mathrm{e}^{-\mathrm{j}k\omega_1\tau/2}}{\mathrm{j}k\omega_1}
    = \frac{2E}{k\omega_1 T}\sin\!\left(\frac{k\omega_1\tau}{2}\right)
    = \frac{E\tau}{T}\,\operatorname{Sa}\!\left(\frac{k\omega_1\tau}{2}\right)
    $$

    当 $k = 0$ 时 $\operatorname{Sa}(0) = 1$，得直流分量 $F_0 = E\tau/T = ED$（幅值乘占空比）。

> **吉布斯（Gibbs）现象**：在存在跳变间断点（如方波）的信号中，用有限项傅里叶级数合成时，间断点附近始终存在约 $9\%$ 的过冲振铃；但随截断项数增大，振铃宽度趋于零，均方能量误差趋于零。

### 13.1.2 周期信号的频谱

<figure class="ed-figure" markdown="span">
  ![图 13-1 奇谐方波的傅里叶级数时域合成（含吉布斯过冲）与单边离散幅度频谱](../../assets/circuits/fig13-fourier-synth.svg)
  <figcaption>图 13-1 奇谐方波的傅里叶级数时域合成（含吉布斯过冲）与单边离散幅度频谱</figcaption>
</figure>

将各次谐波的幅值 $A_{km}$（或 $\lvert F_k \rvert$）和初相位 $\varphi_k$ 随角频率 $\omega = k\omega_1$ 绘出的图形，分别称为**幅度频谱图**与**相位频谱图**。

- **单边频谱**（$\omega \ge 0$）：对应余弦展开式，谱线高度为 $A_0$ 及 $A_{km}\;(k = 1, 2, \dots)$。
- **双边频谱**（$-\infty < \omega < +\infty$）：对应复指数展开式，幅度谱 $\lvert F_k \rvert$ 为**偶函数**（$\lvert F_0 \rvert = \lvert A_0 \rvert$，$\lvert F_{\pm k} \rvert = A_{km}/2$），相位谱 $\arg(F_k)$ 为**奇函数**（$\varphi_{-k} = -\varphi_k$）。
- **周期信号频谱的三大特征**：
  1. **离散性**：频谱为线状谱，仅存在于基波频率的整数倍处，谱线间隔 $\Delta\omega = \omega_1 = 2\pi/T$；
  2. **谐波性**：所有频率分量均为基频 $f_1$ 的整数倍；
  3. **收敛性**：随谐波次数 $k$ 增大，幅值总体趋于零。波形越平滑收敛越快：存在跳变间断点（如方波）按 $1/k$ 衰减；连续但导数跳变（如三角波、全波整流）按 $1/k^2$ 衰减。

**周期矩形脉冲（PWM）频谱包络规律**：幅值为 $E$、脉宽为 $\tau$、周期为 $T$（占空比 $D = \tau/T$）的偶对称脉冲序列，其复指数系数为：

$$
F_k = \frac{E\tau}{T}\,\operatorname{Sa}\!\left(\frac{k\omega_1\tau}{2}\right), \qquad \operatorname{Sa}(x) = \frac{\sin x}{x}
$$

- 包络第一个过零点频率 $f_0 = 1/\tau$ 定义了主要能量集中的**有效带宽**（主瓣带宽 $B \approx 1/\tau$）；
- 脉宽 $\tau$ 越窄，主瓣越宽（高频分量越丰富）；周期 $T$ 越长，谱线间隔 $\Delta f = 1/T$ 越密（当 $T \to \infty$ 时离散谱演变为连续的傅里叶变换频谱）。

**常见工程周期波形的傅里叶展开速查**：

| 周期波形（幅值 $E$，基频 $\omega_1$） | 傅里叶级数展开式 | 衰减规律与谱特征 |
| :--- | :--- | :--- |
| **对称方波**（奇对称 + 半波对称） | $\dfrac{4E}{\pi}\left(\sin\omega_1 t + \dfrac{1}{3}\sin 3\omega_1 t + \dfrac{1}{5}\sin 5\omega_1 t + \cdots\right)$ | 仅奇次谐波，按 $1/k$ 衰减 |
| **对称三角波**（偶对称 + 半波对称） | $\dfrac{8E}{\pi^2}\left(\cos\omega_1 t + \dfrac{1}{3^2}\cos 3\omega_1 t + \dfrac{1}{5^2}\cos 5\omega_1 t + \cdots\right)$ | 仅奇次谐波，按 $1/k^2$ 衰减 |
| **锯齿波**（奇对称，$-T/2$ 至 $T/2$ 线性斜升） | $\dfrac{2E}{\pi}\left(\sin\omega_1 t - \dfrac{1}{2}\sin 2\omega_1 t + \dfrac{1}{3}\sin 3\omega_1 t - \cdots\right)$ | 含全部奇/偶次谐波，按 $1/k$ 衰减 |
| **半波整流正弦波**（$E\sin\omega_1 t$ 截负半周） | $\dfrac{E}{\pi} + \dfrac{E}{2}\sin\omega_1 t - \dfrac{2E}{\pi}\left(\dfrac{\cos 2\omega_1 t}{1\times 3} + \dfrac{\cos 4\omega_1 t}{3\times 5} + \cdots\right)$ | 直流 + 基波 + 偶次谐波 |
| **全波整流正弦波**（$E\lvert\sin\omega_1 t\rvert$） | $\dfrac{2E}{\pi} - \dfrac{4E}{\pi}\left(\dfrac{\cos 2\omega_1 t}{1\times 3} + \dfrac{\cos 4\omega_1 t}{3\times 5} + \dfrac{\cos 6\omega_1 t}{5\times 7} + \cdots\right)$ | 直流 + 仅偶次谐波（纹波基频 $2\omega_1$） |

---

## 13.2 非正弦周期信号的有效值、平均值和平均功率

三角函数系 $\{1, \cos k\omega_1 t, \sin k\omega_1 t\}$ 在一个周期 $[0, T]$ 内满足**两两正交性**：

$$
\int_0^T \cos(m\omega_1 t + \alpha)\cos(n\omega_1 t + \beta)\,\mathrm{d}t = \begin{cases} 0, & m \ne n \\[2pt] \dfrac{T}{2}\cos(\alpha - \beta), & m = n \ge 1 \end{cases}
$$

所有非正弦周期信号的能量与功率性质均直接由此正交性导出。

### 13.2.1 非正弦周期信号的有效值

按热效应等效定义 $F = \sqrt{\dfrac{1}{T}\int_0^T f^2(t)\,\mathrm{d}t}$，将 $f(t) = F_0 + \sum_{k=1}^{\infty} \sqrt{2}\,F_k \cos(k\omega_1 t + \varphi_k)$ 代入展开，交叉项周期积分全为零（帕塞瓦尔定理）：

$$
F = \sqrt{F_0^2 + \sum_{k=1}^{\infty} \frac{F_{km}^2}{2}} = \sqrt{F_0^2 + F_1^2 + F_2^2 + \cdots + F_k^2 + \cdots}
$$

- **核心结论**：非正弦周期信号的有效值等于直流分量与各次谐波有效值的**方均根**（平方和开方），**与各次谐波的初相位 $\varphi_k$ 完全无关**。
- **谐波畸变与波形指标**：
  - **总谐波畸变率（THD）**：$\mathrm{THD} = \dfrac{\sqrt{\sum_{k=2}^{\infty} F_k^2}}{F_1}$（衡量偏离纯正弦的程度）；
  - **波形因数** $K_f = \dfrac{F}{F_{\mathrm{av}}}$（正弦波为 $1.11$）；**波峰因数** $K_p = \dfrac{F_{\max}}{F}$（正弦波为 $\sqrt{2} \approx 1.414$）。

### 13.2.2 非正弦周期信号的平均值

| 平均值 / 测量类型 | 定义公式 | 物理意义与对应仪表 |
| :--- | :---: | :--- |
| **直流平均值（数学平均值）** | $F_{\mathrm{dc}} = \bar{f} = \dfrac{1}{T}\int_0^T f(t)\,\mathrm{d}t = F_0$ | 即傅里叶级数直流分量 $a_0$；**磁电式直流仪表**测得此值 |
| **绝对平均值（整流平均值）** | $F_{\mathrm{av}} = \dfrac{1}{T}\int_0^T \lvert f(t) \rvert\,\mathrm{d}t$ | 全波整流后直流值；正弦波时 $F_{\mathrm{av}} = \dfrac{2}{\pi} F_m \approx 0.637\,F_m$ |
| **真有效值（RMS）** | $F = \sqrt{F_0^2 + \sum_{k=1}^{\infty} F_k^2}$ | **电磁式、电动式、热电式与真有效值（True-RMS）数字表**测得此值 |

### 13.2.3 非正弦周期信号的平均功率

设二端网络端口在关联参考方向下的电压、电流为：

$$
u(t) = U_0 + \sum_{k=1}^{\infty} \sqrt{2}\,U_k \cos(k\omega_1 t + \varphi_{uk}), \qquad i(t) = I_0 + \sum_{k=1}^{\infty} \sqrt{2}\,I_k \cos(k\omega_1 t + \varphi_{ik})
$$

由正交性知**不同频率的电压与电流不产生平均功率**，端口总平均（有功）功率等于直流功率与各同次谐波有功功率的代数和：

$$
P = \frac{1}{T}\int_0^T u(t)i(t)\,\mathrm{d}t = U_0 I_0 + \sum_{k=1}^{\infty} U_k I_k \cos\varphi_k = P_0 + P_1 + P_2 + \cdots
$$

??? note "教材公式推导：正交积分证明非正弦周期信号有效值与平均功率"
    1. **三角函数系正交性验证**：对任意正整数 $m, n$，利用积化和差 $2\cos\alpha\cos\beta = \cos(\alpha - \beta) + \cos(\alpha + \beta)$：

    $$
    \frac{1}{T}\int_0^T 2\cos(m\omega_1 t + \alpha)\cos(n\omega_1 t + \beta)\,\mathrm{d}t
    = \frac{1}{T}\int_0^T \cos\!\bigl[(m-n)\omega_1 t + \alpha - \beta\bigr]\mathrm{d}t
    + \frac{1}{T}\int_0^T \cos\!\bigl[(m+n)\omega_1 t + \alpha + \beta\bigr]\mathrm{d}t
    $$

    因 $(m+n) \ge 2$，第二项在 $[0, T]$ 上跨整数个周期，积分恒为 $0$；第一项当 $m \ne n$ 时同样跨非零整数个周期而积分为 $0$，仅当 $m = n$ 时退化为常数 $\cos(\alpha - \beta)$，积分结果为 $\cos(\alpha - \beta)$。且任意余弦项与直流项乘积在一个周期上的积分亦恒为 $0$。

    2. **平均功率推导**：将 $u(t) = U_0 + \sum_{m=1}^{\infty}\sqrt{2}U_m\cos(m\omega_1 t+\varphi_{um})$ 与 $i(t) = I_0 + \sum_{n=1}^{\infty}\sqrt{2}I_n\cos(n\omega_1 t+\varphi_{in})$ 相乘后逐项在 $[0, T]$ 取均值：所有直流与交流交叉项、所有 $m \ne n$ 的异频交叉项积分全为零，仅余直流项与 $m=n=k$ 的同频项：

    $$
    P = \frac{1}{T}\int_0^T u(t)i(t)\,\mathrm{d}t = U_0 I_0 + \sum_{k=1}^{\infty} U_k I_k\cdot\frac{1}{T}\int_0^T 2\cos(k\omega_1 t + \varphi_{uk})\cos(k\omega_1 t + \varphi_{ik})\,\mathrm{d}t = U_0 I_0 + \sum_{k=1}^{\infty} U_k I_k\cos(\varphi_{uk} - \varphi_{ik})
    $$

    3. **有效值（帕塞瓦尔恒等式）推导**：在上式中令 $u(t) = i(t) = f(t)$（此时 $U_k = I_k = F_k,\; \varphi_k = 0,\; \cos 0 = 1$），立得：

    $$
    F^2 = \frac{1}{T}\int_0^T f^2(t)\,\mathrm{d}t = F_0^2 + \sum_{k=1}^{\infty} F_k^2 \implies F = \sqrt{F_0^2 + \sum_{k=1}^{\infty} F_k^2}
    $$

其中 $\varphi_k = \varphi_{uk} - \varphi_{ik}$ 为第 $k$ 次谐波的阻抗角。端口的**视在功率**与**功率因数**定义为：

$$
S = U I = \sqrt{U_0^2 + \sum_{k=1}^{\infty} U_k^2}\cdot\sqrt{I_0^2 + \sum_{k=1}^{\infty} I_k^2}, \qquad \lambda = \frac{P}{S} \le 1
$$

> **物理洞察**：只有当电压与电流波形完全相似（同比例、同相位，如纯电阻负载）时才满足 $\lambda = 1$；一般情况下即使各次谐波相移为零，只要谐波含量比例不同，也会因**波形畸变**导致 $P < S$（引入畸变功率 $D = \sqrt{S^2 - P^2 - Q^2}$，不可笼统写成 $\lambda = \cos\varphi$）。

---

## 13.3 非正弦周期信号激励下的稳态电路分析

线性时不变（LTI）电路在非正弦周期激励下的稳态分析采用**谐波叠加法**：将激励分解为直流与各次简谐分量后，分别在对应频率下用直流法或相量法求分响应，最后在**时域**叠加。

### 1. 电路元件对不同频率分量的等效模型

| 元件 | 直流分量（$k = 0,\;\omega = 0$） | 第 $k$ 次谐波（$\omega_k = k\omega_1,\;k \ge 1$） | 频率选择特性 |
| :--- | :--- | :--- | :--- |
| **电阻 $R$** | $R$ | $Z_R(k) = R$ | 与频率无关 |
| **电感 $L$** | **短路**（$X_L(0) = 0$） | $Z_L(k) = \mathrm{j}k\omega_1 L = \mathrm{j}k X_{L1}$ | 感抗随 $k$ 线性增大（**通低频、阻高频**） |
| **电容 $C$** | **开路**（$X_C(0) = \infty$） | $Z_C(k) = \dfrac{1}{\mathrm{j}k\omega_1 C} = -\mathrm{j}\dfrac{X_{C1}}{k}$ | 容抗随 $k$ 反比减小（**隔直流、通高频**） |
| **耦合电感 $M$** | 无互感电压（等效短路） | $Z_M(k) = \mathrm{j}k\omega_1 M = \mathrm{j}k X_{M1}$ | 互感抗随 $k$ 线性增大 |

### 2. 谐波叠加法五步分析流程

1. **分解激励**：将非正弦周期电源表示为直流分量与各次谐波之和 $f_s(t) = F_{s0} + \sum_{k=1}^{\infty} \sqrt{2}\,F_{sk}\cos(k\omega_1 t + \varphi_{sk})$；
2. **分频建模与求解**：
   - **直流分量（$k=0$）**：仅保留直流电源，将电感短路、电容开路，用直流电路法求直流稳态响应 $y_0$；
   - **各次谐波（$k \ge 1$）**：仅保留第 $k$ 次谐波电源相量 $\dot{F}_{sk} = F_{sk}\angle\varphi_{sk}$，按 $X_{Lk} = k X_{L1}$、$X_{Ck} = X_{C1}/k$ 画出第 $k$ 次谐波相量模型，用相量法求响应相量 $\dot{Y}_k = Y_k\angle\psi_k$；
3. **还原时域瞬时表达式**：将每次谐波的响应相量转换回瞬时值 $y_k(t) = \sqrt{2}\,Y_k\cos(k\omega_1 t + \psi_k)$；
4. **时域叠加合成总响应**：将直流分量与各次谐波的瞬时值直接相加：

$$
y(t) = y_0 + \sum_{k=1}^{\infty} \sqrt{2}\,Y_k \cos(k\omega_1 t + \psi_k)
$$

5. **计算有效值与功率**：分别由 $Y = \sqrt{y_0^2 + \sum Y_k^2}$ 和 $P = U_0 I_0 + \sum U_k I_k\cos\varphi_k$（或对无源电阻网络直接用 $P = \sum I_j^2 R_j$）求解。

### 3. 谐波滤波、局部谐振与工程应用

由于电感、电容的电抗与谐波次数 $k$ 相关，线性动态电路对不同谐波具有不同的增益与相移，**响应波形一般与激励波形不同（波形畸变 / 滤波效应）**：
- **局部串联谐振（旁路/吸波）**：若某 LC 串联支路满足 $k\omega_1 L = \dfrac{1}{k\omega_1 C}$，则对第 $k$ 次谐波发生串联谐振（无损时等效**短路**），并联在负载端即可将第 $k$ 次谐波旁路滤除；
- **局部并联谐振（阻波/陷波）**：若某 LC 并联支路满足 $k\omega_1 L = \dfrac{1}{k\omega_1 C}$，则对第 $k$ 次谐波发生并联谐振（无损时等效**开路**），串联在通道中即可阻断第 $k$ 次谐波进入负载；
- **整流低通滤波（硬件电源基础）**：全波整流输出含直流分量 $\dfrac{2E}{\pi}$ 与 $2\omega_1, 4\omega_1, \dots$ 偶次纹波；经串联大电感 $L$（通直流、阻高频）与并联大电容 $C$（隔直流、旁路高频）构成的 LC 低通滤波器后，负载上几乎只剩平滑直流，二次及以上纹波被大幅衰减。

---

## 典型解题思路与分析步骤

1. **激励已给出解析展开式（最高频考题）**：
   - 先识别所含频率成分（直流 $k=0$、基波 $k=1$、$k$ 次谐波），统一将各正弦/余弦项转为同一基准并提取有效值相量；
   - **优先排查特殊频率下的开路/短路简化**：直流时 $L$ 短路、$C$ 开路；检查是否存在某次谐波使某 LC 支路恰好谐振（$k X_{L1} = X_{C1}/k$），直接用短路或开路化简电路；
   - 分别计算各频率响应后，**严格在时域相加**，再求有效值与平均功率。
2. **仅给出周期波形图求响应或功率**：
   - 先选好时间原点（必要时先去直流），查波形对称性表确定哪些系数为零，再积分求前几项主要谐波，转入谐波叠加法。
3. **涉及仪表读数与功率计算**：
   - 明确仪表类型：磁电式读直流分量 $F_0$，电磁式/电动式/真有效值表读总有效值 $F$，瓦特表读总平均功率 $P$；
   - 求无源线性网络总有功功率时，若各电阻电流有效值已知，直接用 $P = \sum I_{R_j}^2 R_j$ 往往最快捷，且可用于与 $P = P_0 + \sum P_k$ 交叉验算。

??? example "典型计算例题速览（串联局部谐振与并联阻波滤波）"
    **1. 含三次谐波串联谐振的 RLC 串联电路**
    非正弦周期电压 $u_s(t) = 10 + 20\sqrt{2}\cos(\omega t) + 18\sqrt{2}\cos(3\omega t + 30^\circ)\text{ V}$ 加在 RLC 串联电路两端，$R = 6\,\Omega$，基波下 $\omega L = 1\,\Omega$、$\dfrac{1}{\omega C} = 9\,\Omega$。求 $i(t)$、$I$、$P$ 及 $\lambda$。

    - **直流（$k = 0,\; U_{s0} = 10\text{ V}$）**：$L$ 短路、$C$ 开路 $\implies I_0 = 0\text{ A}$（电容分压 $U_{C0} = 10\text{ V}$）。
    - **基波（$k = 1,\; \dot{U}_{s1} = 20\angle 0^\circ\text{ V}$）**：$Z(1) = 6 + \mathrm{j}(1 - 9) = 6 - \mathrm{j}8 = 10\angle -53.1^\circ\,\Omega$：

    $$
    \dot{I}_1 = \frac{20\angle 0^\circ}{10\angle -53.1^\circ} = 2\angle 53.1^\circ\text{ A} \implies i_1(t) = 2\sqrt{2}\cos(\omega t + 53.1^\circ)\text{ A}
    $$

    - **三次谐波（$k = 3,\; \dot{U}_{s3} = 18\angle 30^\circ\text{ V}$）**：$X_{L3} = 3\,\Omega,\; X_{C3} = 9/3 = 3\,\Omega$，发生**串联谐振**，$Z(3) = 6\,\Omega$：

    $$
    \dot{I}_3 = \frac{18\angle 30^\circ}{6} = 3\angle 30^\circ\text{ A} \implies i_3(t) = 3\sqrt{2}\cos(3\omega t + 30^\circ)\text{ A}
    $$

    - **合成与功率**：$i(t) = 2\sqrt{2}\cos(\omega t + 53.1^\circ) + 3\sqrt{2}\cos(3\omega t + 30^\circ)\text{ A}$；$I = \sqrt{0^2 + 2^2 + 3^2} = \sqrt{13} \approx 3.61\text{ A}$；$U_s = \sqrt{10^2 + 20^2 + 18^2} = \sqrt{824} \approx 28.71\text{ V}$；$P = I^2 R = 13\times 6 = 78\text{ W}$（验算：$P_0 + P_1 + P_3 = 0 + 20\times 2\times 0.6 + 18\times 3\times 1 = 78\text{ W}$）；$\lambda = \dfrac{78}{\sqrt{824}\times\sqrt{13}} \approx 0.754$。

    **2. LC 并联阻波滤波器抑制特定次谐波**
    若电压源 $u_s(t) = 12 + 10\sqrt{2}\cos\omega t + 6\sqrt{2}\cos 3\omega t\text{ V}$ 经一个无损 $L, C$ 并联支路后接负载电阻 $R_L = 4\,\Omega$，设计 $\omega L = 2\,\Omega$、$\dfrac{1}{\omega C} = 18\,\Omega$：

    - 对直流（$k=0$）：$L$ 短路 $\implies U_{R0} = 12\text{ V}$ 无损直通；
    - 对三次谐波（$k=3$）：$X_{L3} = 6\,\Omega = X_{C3} = 18/3\,\Omega$，LC 并联支路发生**并联谐振等效开路** $\implies U_{R3} = 0\text{ V}$，三次谐波被完全阻断！

!!! warning "高频易错点"
    1. **严禁不同频率的相量直接相加**：相量仅代表同频率正弦量，不同次谐波的相量 $\dot{I}_1, \dot{I}_3$ 旋转角速度不同，**绝不可写成 $\dot{I} = I_0 + \dot{I}_1 + \dot{I}_3$**，必须各自还原为时域瞬时表达式后再相加。
    2. **有效值计算中混淆幅值与有效值（或误给直流项除以 $\sqrt{2}$）**：余弦项前系数为**幅值 $U_{km}$**，代入 $U = \sqrt{U_0^2 + \sum (U_{km}/\sqrt{2})^2}$ 时交流项须除以 $\sqrt{2}$，而直流分量 $U_0$ **直接平方、绝不除以 $\sqrt{2}$**。
    3. **算错第 $k$ 次谐波的感抗与容抗**：第 $k$ 次谐波感抗**乘以 $k$**（$X_{Lk} = k X_{L1}$），容抗**除以 $k$**（$X_{Ck} = X_{C1}/k$）；直流分量下电容开路时支路电流为零，但电容两端仍可能承受全部直流电源电压。
    4. **误将非正弦电路的功率因数等同于 $\cos\varphi$**：非正弦电路没有单一相位差角，功率因数只能按 $\lambda = P/(UI)$ 计算；且总视在功率 $S = UI$ 一般不等于各次谐波视在功率之和。
    5. **仪表类型判断失误**：磁电式仪表只响应直流分量 $F_0$（纯交流周期波读数为零）；电磁式、电动式与真有效值表响应方均根有效值 $F$；普通整流系表按正弦波形因数 $1.11$ 刻度，测非正弦波会有误差。

---

## 本章核心公式速查

| 知识点 | 核心公式 | 适用条件 / 备注 |
| :--- | :--- | :--- |
| **傅里叶级数（余弦形式）** | $f(t) = A_0 + \sum_{k=1}^{\infty} A_{km}\cos(k\omega_1 t + \varphi_k)$ | $\omega_1 = \dfrac{2\pi}{T},\; A_{km} = \sqrt{a_k^2 + b_k^2}$ |
| **傅里叶系数** | $a_0 = \dfrac{1}{T}\int_T f(t)\,\mathrm{d}t,\; a_k = \dfrac{2}{T}\int_T f(t)\cos k\omega_1 t\,\mathrm{d}t,\; b_k = \dfrac{2}{T}\int_T f(t)\sin k\omega_1 t\,\mathrm{d}t$ | 可利用偶/奇/半波对称性简化积分 |
| **复指数傅里叶系数** | $F_k = \dfrac{1}{T}\int_T f(t)\mathrm{e}^{-\mathrm{j}k\omega_1 t}\,\mathrm{d}t = \dfrac{1}{2}(a_k - \mathrm{j}b_k)$ | $\lvert F_{-k} \rvert = \lvert F_k \rvert,\; \varphi_{-k} = -\varphi_k$ |
| **周期矩形脉冲频谱** | $F_k = \dfrac{E\tau}{T}\,\operatorname{Sa}\!\left(\dfrac{k\omega_1\tau}{2}\right)$ | 主瓣带宽 $B = 1/\tau$，谱线间隔 $\Delta f = 1/T$ |
| **非正弦信号有效值** | $F = \sqrt{F_0^2 + \sum_{k=1}^{\infty} F_k^2} = \sqrt{F_0^2 + \sum_{k=1}^{\infty} \dfrac{F_{km}^2}{2}}$ | 与各次谐波初相位无关 |
| **平均值（直流 / 绝对）** | $F_{\mathrm{dc}} = \dfrac{1}{T}\int_0^T f(t)\,\mathrm{d}t = F_0,\qquad F_{\mathrm{av}} = \dfrac{1}{T}\int_0^T \lvert f(t) \rvert\,\mathrm{d}t$ | 磁电式表测 $F_{\mathrm{dc}}$ |
| **平均功率与功率因数** | $P = U_0 I_0 + \sum_{k=1}^{\infty} U_k I_k\cos\varphi_k,\qquad S = UI,\qquad \lambda = \dfrac{P}{S}$ | 不同频率电压电流不产生平均功率 |
| **第 $k$ 次谐波电抗** | $X_{Lk} = k\omega_1 L = k X_{L1},\qquad X_{Ck} = \dfrac{1}{k\omega_1 C} = \dfrac{X_{C1}}{k}$ | $k=0$ 时 $L$ 短路、$C$ 开路 |
| **时域稳态叠加响应** | $y(t) = y_0 + \sum_{k=1}^{\infty} \sqrt{2}\,Y_k\cos(k\omega_1 t + \psi_k)$ | 先分频相量求 $\dot{Y}_k$，**再还原时域叠加** |
