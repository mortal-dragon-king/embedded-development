# 第 15 章 电路的复频域分析

!!! abstract "本章定位与核心脉络"
    本章引入**拉普拉斯变换**，将线性动态电路的时域微积分方程直接转化为**复频域（$s$ 域）代数方程**，彻底突破第 8 章经典法在高阶电路中求特征根与待定积分常数的瓶颈，并将第 14 章的正弦稳态频率特性纳入更统一的复频域框架。

    - **核心演进主线**：傅里叶变换推广 $\rightarrow$ 单边拉普拉斯变换（性质与常用变换对） $\rightarrow$ 部分分式分解求逆变换 $\rightarrow$ $s$ 域运算电路模型与**运算法** $\rightarrow$ 复频域网络函数 $H(s)$（零极点分布与稳定性判据） $\rightarrow$ $H(\mathrm{j}\omega) = H(s)\big|_{s=\mathrm{j}\omega}$ 与零极点矢量法分析频率特性。
    - **工程与后续衔接**：$s$ 域分析、传递函数 $H(s)$ 与零极点图是《信号与系统》《自动控制原理》、开关电源环路补偿（PID / Type II / III）及模拟滤波器设计的核心数学工具。

---

## 15.1 拉普拉斯变换

### 15.1.1 从傅里叶变换到拉普拉斯变换

1. **傅里叶变换的局限**：将非周期函数视为周期 $T \to \infty$ 的周期函数，第 13 章傅里叶级数演化为连续频谱的傅里叶变换：

$$
F(\mathrm{j}\omega) = \int_{-\infty}^{\infty} f(t)\mathrm{e}^{-\mathrm{j}\omega t}\,\mathrm{d}t, \qquad f(t) = \frac{1}{2\pi}\int_{-\infty}^{\infty} F(\mathrm{j}\omega)\mathrm{e}^{\mathrm{j}\omega t}\,\mathrm{d}\omega
$$

   该积分要求 $f(t)$ 满足狄里克雷条件且**绝对可积**（$\int_{-\infty}^{\infty}\lvert f(t)\rvert\,\mathrm{d}t < \infty$），导致阶跃函数 $\varepsilon(t)$、正弦函数、增长指数 $\mathrm{e}^{\alpha t}\;(\alpha>0)$ 无法直接求变换。
2. **引入收敛因子与复频率**：给 $f(t)$ 乘以衰减因子 $\mathrm{e}^{-\sigma t}$（选取足够大的实数 $\sigma$ 使 $\int_{-\infty}^{\infty}\lvert f(t)\rvert\mathrm{e}^{-\sigma t}\,\mathrm{d}t < \infty$），令复频率 $s = \sigma + \mathrm{j}\omega$，并将电路换路前的 $t < 0$ 区间截断，即得**单边拉普拉斯变换**与**布罗米维奇逆变换积分**：

$$
F(s) = \mathcal{L}[f(t)] = \int_{0_-}^{\infty} f(t)\mathrm{e}^{-st}\,\mathrm{d}t, \qquad f(t) = \mathcal{L}^{-1}[F(s)] = \frac{1}{2\pi\mathrm{j}} \int_{\sigma - \mathrm{j}\infty}^{\sigma + \mathrm{j}\infty} F(s)\mathrm{e}^{st}\,\mathrm{d}s
$$

   - $f(t)$ 称为**原函数**，$F(s)$ 称为**象函数**；二者在 $[0_-, +\infty)$ 上具有**唯一性（一一对应）**。
   - **积分下限取 $0_-$ 的原因**：保证 $t=0$ 时刻可能出现的冲激函数 $\delta(t)$（以及换路瞬间电容电压/电感电流跃变）被完整纳入积分区间，从而仅凭 $0_-$ 原始状态即可直接求解全响应。

### 15.1.2 拉普拉斯变换的基本性质

设 $\mathcal{L}[f(t)] = F(s)$，$\mathcal{L}[f_1(t)] = F_1(s)$，$\mathcal{L}[f_2(t)] = F_2(s)$，常用性质汇总如下：

| 性质名称 | 时域原函数运算 | 复频域象函数表达 | 关键条件 / 物理意义 |
| :--- | :--- | :--- | :--- |
| **线性性质** | $Af_1(t) \pm Bf_2(t)$ | $AF_1(s) \pm BF_2(s)$ | $A, B$ 为任意常数，保证 KCL/KVL 线性不变 |
| **时域一阶微分** | $\dfrac{\mathrm{d}f(t)}{\mathrm{d}t}$ | $sF(s) - f(0_-)$ | **初值取 $0_-$**，将微分算子化为乘 $s$ 并带入初值 |
| **时域 $n$ 阶微分** | $\dfrac{\mathrm{d}^n f(t)}{\mathrm{d}t^n}$ | $s^n F(s) - \sum_{k=1}^{n} s^{n-k} f^{(k-1)}(0_-)$ | 高阶微分方程直接代数化 |
| **时域积分** | $\int_{-\infty}^{t} f(\tau)\,\mathrm{d}\tau$ | $\dfrac{F(s)}{s} + \dfrac{f^{(-1)}(0_-)}{s}$ | $f^{(-1)}(0_-) = \int_{-\infty}^{0_-} f(\tau)\,\mathrm{d}\tau$；若下限为 $0_-$ 则仅剩 $F(s)/s$ |
| **时域平移（延时）** | $f(t - t_0)\varepsilon(t - t_0)$ | $\mathrm{e}^{-st_0} F(s)$ | $t_0 > 0$，用于矩形脉冲、分段延迟信号分解 |
| **复频域平移（频移）** | $f(t)\mathrm{e}^{-s_0 t}$ | $F(s + s_0)$ | 乘衰减指数 $\mathrm{e}^{-at}$ 对应 $s \to s + a$ |
| **尺度变换** | $f(at)$ | $\dfrac{1}{a}F\!\left(\dfrac{s}{a}\right)$ | $a > 0$，时域压缩对应复频域展宽 |
| **复频域微分** | $t^n f(t)$ | $(-1)^n \dfrac{\mathrm{d}^n F(s)}{\mathrm{d}s^n}$ | 便于推导 $t\mathrm{e}^{-at}$、$t\sin\omega t$ 等象函数 |
| **初值定理** | $f(0_+) = \lim_{t \to 0_+} f(t)$ | $\lim_{s \to \infty} sF(s)$ | 要求 $F(s)$ 为真分式（$f(t)$ 在 $t=0$ 处无冲激项） |
| **终值定理** | $f(\infty) = \lim_{t \to \infty} f(t)$ | $\lim_{s \to 0} sF(s)$ | 要求 $sF(s)$ **全部极点位于左半 $s$ 平面**（$\mathrm{Re}(p_i) < 0$） |

??? note "教材公式推导：单边拉普拉斯变换微分、时移与初/终值定理严格证明"
    1. **时域一阶微分性质（分部积分法）**：

    $$
    \mathcal{L}\!\left[\frac{\mathrm{d}f(t)}{\mathrm{d}t}\right] = \int_{0_-}^{\infty} \frac{\mathrm{d}f(t)}{\mathrm{d}t}\mathrm{e}^{-st}\,\mathrm{d}t = \Bigl[f(t)\mathrm{e}^{-st}\Bigr]_{0_-}^{\infty} + s\int_{0_-}^{\infty} f(t)\mathrm{e}^{-st}\,\mathrm{d}t
    $$

    在收敛域内 $\lim_{t\to\infty} f(t)\mathrm{e}^{-st} = 0$，下限处 $\mathrm{e}^{-s\cdot 0_-} = 1$，故直接得：

    $$
    \mathcal{L}[f'(t)] = sF(s) - f(0_-)
    $$

    2. **时域平移（延时）性质**：设 $t_0 > 0$，令 $\tau = t - t_0$（当 $t < t_0$ 时 $\varepsilon(t - t_0) = 0$，积分下限变为 $t_0$）：

    $$
    \mathcal{L}\bigl[f(t - t_0)\varepsilon(t - t_0)\bigr] = \int_{t_0}^{\infty} f(t - t_0)\mathrm{e}^{-st}\,\mathrm{d}t = \int_{0_-}^{\infty} f(\tau)\mathrm{e}^{-s(\tau + t_0)}\,\mathrm{d}\tau = \mathrm{e}^{-st_0} F(s)
    $$

    3. **初值定理与终值定理**：将微分性质的积分拆为 $[0_-, 0_+]$ 与 $[0_+, \infty)$：

    $$
    sF(s) - f(0_-) = \int_{0_-}^{0_+} f'(t)\mathrm{e}^{-st}\,\mathrm{d}t + \int_{0_+}^{\infty} f'(t)\mathrm{e}^{-st}\,\mathrm{d}t = \bigl[f(0_+) - f(0_-)\bigr] + \int_{0_+}^{\infty} f'(t)\mathrm{e}^{-st}\,\mathrm{d}t
    $$

    消去两端 $-f(0_-)$ 得 $sF(s) = f(0_+) + \int_{0_+}^{\infty} f'(t)\mathrm{e}^{-st}\,\mathrm{d}t$。
    - 令 $s \to \infty$（假设 $f(t)$ 在 $t=0$ 处无冲激）：积分项因 $\mathrm{e}^{-st} \to 0$ 而消失 $\implies f(0_+) = \lim_{s\to\infty} sF(s)$；
    - 令 $s \to 0$（假设 $f(\infty)$ 存在，即 $sF(s)$ 全部极点在左半平面）：右边化为 $f(0_+) + \int_{0_+}^{\infty} f'(t)\,\mathrm{d}t = f(\infty) \implies f(\infty) = \lim_{s\to 0} sF(s)$。

### 15.1.3 常用函数的拉普拉斯变换对

| 原函数 $f(t)\;(t \ge 0_-)$ | 象函数 $F(s)$ | 原函数 $f(t)\;(t \ge 0_-)$ | 象函数 $F(s)$ |
| :--- | :--- | :--- | :--- |
| 单位冲激 $\delta(t)$ | $1$ | 冲激偶 $\dfrac{\mathrm{d}\delta(t)}{\mathrm{d}t}$ | $s$ |
| 单位阶跃 $\varepsilon(t)$ | $\dfrac{1}{s}$ | $t^n$（$n$ 为正整数） | $\dfrac{n!}{s^{n+1}}$ |
| $\mathrm{e}^{-at}$ | $\dfrac{1}{s + a}$ | $t\mathrm{e}^{-at}$ | $\dfrac{1}{(s + a)^2}$ |
| $t^n \mathrm{e}^{-at}$（$n \in \mathbb{Z}^+$） | $\dfrac{n!}{(s + a)^{n+1}}$ | $\dfrac{1}{a}(1 - \mathrm{e}^{-at})$ | $\dfrac{1}{s(s + a)}$ |
| $\sin\omega t$ | $\dfrac{\omega}{s^2 + \omega^2}$ | $\cos\omega t$ | $\dfrac{s}{s^2 + \omega^2}$ |
| $\mathrm{e}^{-at}\sin\omega t$ | $\dfrac{\omega}{(s + a)^2 + \omega^2}$ | $\mathrm{e}^{-at}\cos\omega t$ | $\dfrac{s + a}{(s + a)^2 + \omega^2}$ |
| $t\sin\omega t$ | $\dfrac{2\omega s}{(s^2 + \omega^2)^2}$ | $t\cos\omega t$ | $\dfrac{s^2 - \omega^2}{(s^2 + \omega^2)^2}$ |
| $\dfrac{1}{b - a}(\mathrm{e}^{-at} - \mathrm{e}^{-bt})$ | $\dfrac{1}{(s + a)(s + b)}$ | $2\lvert k_1\rvert \mathrm{e}^{-\alpha t}\cos(\beta t + \theta)$ | $\dfrac{k_1}{s+\alpha-\mathrm{j}\beta} + \dfrac{k_1^*}{s+\alpha+\mathrm{j}\beta}$ |

---

## 15.2 拉普拉斯逆变换与部分分式分解法

工程上极少直接计算布罗米维奇复变积分，而是将有理象函数 $F(s) = \dfrac{A(s)}{B(s)} = \dfrac{a_m s^m + \dots + a_0}{b_n s^n + \dots + b_0}$ 展开为**部分分式**后查表反演。

- **真分式与假分式预处理**：若 $m \ge n$（**假分式**），必须先用**多项式长除法**化为整式与真分式之和 $F(s) = Q(s) + \dfrac{R(s)}{B(s)}$（$\deg R < \deg B$）。商项 $Q(s) = c_0 + c_1 s + \dots$ 逆变换为 $c_0\delta(t) + c_1\delta'(t) + \dots$，再对真分式按极点（$B(s) = 0$ 的根）类型展开。

### 1. 单实极点

若 $F(s)$ 仅有互异单实极点 $p_1, p_2, \dots, p_n$，则：

$$
F(s) = \sum_{i=1}^{n} \frac{k_i}{s - p_i}, \qquad k_i = (s - p_i)F(s)\Big|_{s = p_i} \quad \Longleftrightarrow \quad f(t) = \sum_{i=1}^{n} k_i \mathrm{e}^{p_i t}\varepsilon(t)
$$

### 2. 共轭复极点

若 $B(s)$ 含一对共轭复极点 $p_{1,2} = -\alpha \pm \mathrm{j}\beta$（即因子 $(s + \alpha)^2 + \beta^2$），仍按单极点法求其一留数 $k_1$，另一留数必为其共轭 $k_2 = k_1^*$：

$$
k_1 = (s + \alpha - \mathrm{j}\beta)F(s)\Big|_{s = -\alpha + \mathrm{j}\beta} = P + \mathrm{j}Q = \lvert k_1\rvert \angle\theta \qquad (\theta = \arg k_1)
$$

两项合并后直接写出实数形式原函数（避免复指数运算）：

$$
\mathcal{L}^{-1}\!\left[\frac{k_1}{s + \alpha - \mathrm{j}\beta} + \frac{k_1^*}{s + \alpha + \mathrm{j}\beta}\right] = 2\mathrm{e}^{-\alpha t}(P\cos\beta t - Q\sin\beta t) = 2\lvert k_1\rvert\mathrm{e}^{-\alpha t}\cos(\beta t + \theta)
$$

*(注：若 $F(s)$ 分母仅为单一二次式，也可直接配方拆为 $\frac{s+\alpha}{(s+\alpha)^2+\beta^2}$ 与 $\frac{\beta}{(s+\alpha)^2+\beta^2}$ 查表，计算更快捷。)*

### 3. 多重极点

若 $F(s)$ 在 $s = p_0$ 处有 $r$ 重极点，令辅助函数 $F_1(s) = (s - p_0)^r F(s)$，则该重极点对应的部分分式为：

$$
F(s) = \frac{k_0}{(s - p_0)^r} + \frac{k_1}{(s - p_0)^{r-1}} + \dots + \frac{k_{r-1}}{s - p_0} + \text{其余项}, \qquad k_i = \frac{1}{i!}\,\frac{\mathrm{d}^i F_1(s)}{\mathrm{d}s^i}\Big|_{s = p_0} \quad (i = 0, 1, \dots, r-1)
$$

查表得其对应原函数（注意分母阶乘与幂次的配对）：

$$
f_0(t) = \left[\frac{k_0}{(r-1)!}\,t^{r-1} + \frac{k_1}{(r-2)!}\,t^{r-2} + \dots + k_{r-1}\right]\mathrm{e}^{p_0 t}\varepsilon(t)
$$

??? note "教材公式推导：共轭复极点实数合并与 $r$ 重极点求导留数公式证明"
    1. **共轭复极点合并**：设 $k_1 = P + \mathrm{j}Q = |k_1|\mathrm{e}^{\mathrm{j}\theta}$，对应共轭对 $p_{1,2} = -\alpha \pm \mathrm{j}\beta$ 的反演为：

    $$
    f_c(t) = k_1\mathrm{e}^{(-\alpha + \mathrm{j}\beta)t} + k_1^*\mathrm{e}^{(-\alpha - \mathrm{j}\beta)t} = \mathrm{e}^{-\alpha t}\bigl[|k_1|\mathrm{e}^{\mathrm{j}(\beta t + \theta)} + |k_1|\mathrm{e}^{-\mathrm{j}(\beta t + \theta)}\bigr] = 2|k_1|\mathrm{e}^{-\alpha t}\cos(\beta t + \theta)
    $$

    展开 $\cos(\beta t + \theta) = \cos\theta\cos\beta t - \sin\theta\sin\beta t$，并代入 $|k_1|\cos\theta = P$、$|k_1|\sin\theta = Q$，立得：

    $$
    f_c(t) = 2\mathrm{e}^{-\alpha t}(P\cos\beta t - Q\sin\beta t)
    $$

    2. **$r$ 重极点系数公式**：将 $F(s) = \dfrac{k_0}{(s-p_0)^r} + \dfrac{k_1}{(s-p_0)^{r-1}} + \cdots + \dfrac{k_{r-1}}{s-p_0} + G(s)$ 两边同乘 $(s - p_0)^r$，得辅助函数：

    $$
    F_1(s) = (s - p_0)^r F(s) = k_0 + k_1(s - p_0) + k_2(s - p_0)^2 + \cdots + k_{r-1}(s - p_0)^{r-1} + (s - p_0)^r G(s)
    $$

    这正是 $F_1(s)$ 在 $s = p_0$ 处的泰勒展开！对 $F_1(s)$ 连续求 $i$ 阶导数再令 $s = p_0$，所有低于 $i$ 次的项求导后为零，高于 $i$ 次的项代入 $s = p_0$ 为零，仅剩 $i!\,k_i$，故 $k_i = \dfrac{1}{i!}\left.\dfrac{\mathrm{d}^i F_1(s)}{\mathrm{d}s^i}\right|_{s=p_0}$。

---

## 15.3 线性电路的 $s$ 域运算模型

### 15.3.1 KCL、KVL 与元件的 $s$ 域运算形式

<figure class="ed-figure" markdown="span">
  ![图 15-1 教材原图：电阻、电感与电容元件的时域模型及含 0- 初值的 s 域运算模型](../../assets/circuits/ch15/ct15-01-s-domain-rlc-models.png)
  <figcaption>图 15-1 教材原图：R、L、C 元件时域模型与串联电压源/并联电流源 s 域运算电路模型（《电路分析》第 2 版）</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 15-2 教材原图：耦合电感元件的时域模型及含 0- 初始储能的 s 域运算电路模型](../../assets/circuits/ch15/ct15-02-s-coupled-inductor.png)
  <figcaption>图 15-2 教材原图：耦合电感时域模型与 s 域串联附加电源运算模型（《电路分析》第 2 版）</figcaption>
</figure>

对时域基尔霍夫定律取拉氏变换，由线性性质直接得 $s$ 域形式：

$$
\text{KCL: } \sum I(s) = 0, \qquad \text{KVL: } \sum U(s) = 0
$$

??? note "教材公式推导：由时域 VCR 直接导出 $L$、$C$ 与耦合电感的 $s$ 域串联/并联模型"
    在关联参考方向下，对各元件的时域微积分 VCR 应用单边拉氏变换的微分性质 $\mathcal{L}[f'(t)] = sF(s) - f(0_-)$：

    1. **电感元件 $u_L(t) = L\dfrac{\mathrm{d}i_L}{\mathrm{d}t}$**：

    $$
    U_L(s) = L\bigl[s I_L(s) - i_L(0_-)\bigr] = sL I_L(s) - L i_L(0_-)
    $$

    此式即图 15-1 中（b）串联模型：阻抗 $sL$ 串联附加电压源 $L i_L(0_-)$（因前为减号，极性与 $U_L(s)$ **相反**）。两边同除以 $sL$ 并移项：

    $$
    I_L(s) = \frac{1}{sL}U_L(s) + \frac{i_L(0_-)}{s}
    $$

    即图 15-1 中（c）并联模型：导纳 $\dfrac{1}{sL}$ 并联附加电流源 $\dfrac{i_L(0_-)}{s}$（方向与 $I_L(s)$ **相同**）。

    2. **电容元件 $i_C(t) = C\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$**：

    $$
    I_C(s) = C\bigl[s U_C(s) - u_C(0_-)\bigr] = sC U_C(s) - C u_C(0_-)
    $$

    即图 15-1 下（c）并联模型：导纳 $sC$ 并联与 $I_C(s)$ **反向**的附加电流源 $C u_C(0_-)$。两边同除以 $sC$ 并移项：

    $$
    U_C(s) = \frac{1}{sC}I_C(s) + \frac{u_C(0_-)}{s}
    $$

    即图 15-1 下（b）串联模型：阻抗 $\dfrac{1}{sC}$ 串联与 $U_C(s)$ **同极性**的附加电压源 $\dfrac{u_C(0_-)}{s}$。

    3. **耦合电感**（图 15-2 同进同名端）：对 $u_1 = L_1 i_1' + M i_2'$ 与 $u_2 = L_2 i_2' + M i_1'$ 两边取单边拉氏变换，直接得：

    $$
    \begin{cases}
    U_1(s) = sL_1 I_1(s) + sM I_2(s) - L_1 i_1(0_-) - M i_2(0_-) \\
    U_2(s) = sL_2 I_2(s) + sM I_1(s) - L_2 i_2(0_-) - M i_1(0_-)
    \end{cases}
    $$

    可见每个线圈不仅存在自感初始电源 $L_k i_k(0_-)$，还额外串接互感初始电源 $M i_j(0_-)$，二者极性均与端口电压相反。

对各线性时不变元件的时域 VCR（均取**关联参考方向**，耦合电感取同名端同流入）取单边拉氏变换，可得其**运算阻抗 / 导纳**及反映 $0_-$ 初始储能的**串联电压源模型**与**并联电流源模型**：

| 元件 | 运算阻抗 $Z(s)$ | 串联（电压源）模型方程与极性 | 并联（电流源）模型方程与方向 |
| :--- | :---: | :--- | :--- |
| **电阻 $R$** | $R$ | $U_R(s) = R I_R(s)$（无附加源） | $I_R(s) = G U_R(s)$（无附加源） |
| **电感 $L$** | $sL$ | $U_L(s) = sL I_L(s) - L i_L(0_-)$<br>附加电压源 $L i_L(0_-)$ 极性与 $U_L(s)$ **相反** | $I_L(s) = \dfrac{1}{sL}U_L(s) + \dfrac{i_L(0_-)}{s}$<br>附加电流源 $\dfrac{i_L(0_-)}{s}$ 方向与 $I_L(s)$ **相同** |
| **电容 $C$** | $\dfrac{1}{sC}$ | $U_C(s) = \dfrac{1}{sC}I_C(s) + \dfrac{u_C(0_-)}{s}$<br>附加电压源 $\dfrac{u_C(0_-)}{s}$ 极性与 $U_C(s)$ **相同** | $I_C(s) = sC U_C(s) - C u_C(0_-)$<br>附加电流源 $C u_C(0_-)$ 方向与 $I_C(s)$ **相反** |
| **耦合电感 $L_1, L_2, M$** | $sL_1,\;sL_2,\;sM$ | $\begin{cases} U_1(s) = sL_1 I_1(s) + sM I_2(s) - L_1 i_1(0_-) - M i_2(0_-) \\ U_2(s) = sL_2 I_2(s) + sM I_1(s) - L_2 i_2(0_-) - M i_1(0_-) \end{cases}$<br>每个线圈均串接与电压极性相反的附加源 $L_k i_k(0_-) + M i_j(0_-)$ | 通常采用受控源去耦或 T 形等效后化归单电感处理（若两电流异流入同名端，所有 $M$ 项均改为**负号**） |

- **独立源与受控源**：独立源 $u_S(t), i_S(t)$ 变换为 $U_S(s), I_S(s)$；线性受控源控制系数（$\mu, g_m, r_m, \beta$）不变，控制量与受控量替换为对应象函数。
- **附加电源极性速记**：**电流过电感“顺推”**（串源电压助推电流，即与 $U_L$ 反极性；并源电流顺 $I_L$）；**电压跨电容“维持”**（串源电压与 $U_C$ 同极性；并源电流逆 $I_C$ 流出正极）。
- **串/并联模型互换**：两种模型互为戴维宁–诺顿等效变换，例如电感串联电压源 $L i_L(0_-)$ 除以阻抗 $sL$ 恰得并联电流源 $i_L(0_-)/s$；电容串联电压源 $u_C(0_-)/s$ 除以阻抗 $1/(sC)$ 恰得并联电流源 $C u_C(0_-)$。

### 15.3.2 运算法求解线性动态电路步骤

1. **求 $0_-$ 初始状态**：由换路前（$t < 0$）电路求出全部电容电压 $u_C(0_-)$ 与电感电流 $i_L(0_-)$；
2. **画 $s$ 域运算电路**：将换路后（$t > 0$）电路中各元件替换为 $s$ 域模型（按分析方法灵活选用串联或并联模型，如网孔法优先选串联电压源模型、节点法优先选并联电流源模型），并将独立激励取拉氏变换；
3. **代数求解象函数**：直接应用直流电阻电路的一切定理与方法（网孔法、节点法、叠加定理、戴维宁等效等）求目标响应的象函数 $U(s)$ 或 $I(s)$；
4. **反演得时域全响应**：用部分分式展开与查表求拉普拉斯逆变换，所得结果**一步包含零输入响应与零状态响应**，无需在时域单独求 $0_+$ 初值和待定积分常数。

**三种动态电路核心分析方法对比**：

| 分析方法 | 适用范围 | 方程类型 | 初值处理 | 典型优势 |
| :--- | :--- | :--- | :--- | :--- |
| **时域经典法 / 三要素法** | 一阶及简单二阶线性电路 | 常系数微分方程 | 须另求 $0_+$ 初值与积分常数 | 一阶直流激励用三要素法最快 |
| **相量法（$\mathrm{j}\omega$ 域）** | 同频正弦激励**稳态**响应 | 复数代数方程 | 不考虑初值（仅求稳态） | 稳态计算、功率与谐振分析极简 |
| **拉氏运算法（$s$ 域）** | 任意阶线性时不变电路**全响应** | $s$ 域有理代数方程 | $0_-$ 初值直接化为附加电源 | 统一求解高阶暂态、奇异激励与分段信号 |

---

## 15.4 复频域网络函数 $H(s)$ 及零极点与稳定性判据

### 15.4.1 网络函数 $H(s)$ 的定义、分类与核心性质

1. **定义**：对于**线性时不变、零状态、单一独立激励**网络，响应象函数 $R(s)$ 与激励象函数 $E(s)$ 之比定义为复频域网络函数：

$$
H(s) \triangleq \frac{R(s)}{E(s)} \qquad \text{（所有储能元件初始状态为零）}
$$

$H(s)$ 仅取决于网络拓扑与元件参数，与激励大小、波形无关。按端口与电参量组合分为 **6 类网络函数**：

| 类型 | 驱动点函数（激励与响应在同一端口） | 转移函数（激励与响应在不同端口） |
| :--- | :--- | :--- |
| **阻抗类（量纲 $\Omega$）** | 驱动点阻抗 $Z_{11}(s) = \dfrac{U_1(s)}{I_1(s)}$ | 转移阻抗 $Z_{21}(s) = \dfrac{U_2(s)}{I_1(s)}$ |
| **导纳类（量纲 $\mathrm{S}$）** | 驱动点导纳 $Y_{11}(s) = \dfrac{I_1(s)}{U_1(s)}$ | 转移导纳 $Y_{21}(s) = \dfrac{I_2(s)}{U_1(s)}$ |
| **无量纲比值类** | — | 转移电压比 $H_U(s) = \dfrac{U_2(s)}{U_1(s)}$；转移电流比 $H_I(s) = \dfrac{I_2(s)}{I_1(s)}$ |

2. **与冲激响应及零状态响应的关系**：当激励为 $e(t) = \delta(t)$ 时 $E(s) = 1$，故 $R(s) = H(s)$，由此建立三大核心桥梁：

$$
H(s) = \mathcal{L}[h(t)] \;\Longleftrightarrow\; h(t) = \mathcal{L}^{-1}[H(s)], \qquad R_{\text{zs}}(s) = H(s)E(s) \;\Longleftrightarrow\; r_{\text{zs}}(t) = h(t) * e(t)
$$

### 15.4.2 零极点分布与稳定性判据

<figure class="ed-figure" markdown="span">
  ![图 15-3 复频率 s 平面极点位置与时域固有响应稳定性对应关系](../../assets/circuits/fig15-s-plane.svg)
  <figcaption>图 15-3 复频率 s 平面极点位置与时域固有响应稳定性对应关系</figcaption>
</figure>

将集中参数线性时不变电路的 $H(s)$ 因式分解为：

$$
H(s) = H_0 \,\frac{\prod_{i=1}^{m}(s - z_i)}{\prod_{j=1}^{n}(s - p_j)}
$$

其中分子根 $z_i$ 为**零点**（在 $s$ 平面用 `○` 标出），分母根 $p_j$ 为**极点**（用 `×` 标出），$H_0$ 为比例因子。

- **物理本质**：$H(s)$ 的极点 $p_j$ 即电路微分方程的**特征根（网络固有频率 / 自然频率）**，决定零状态响应中自由分量的变化规律与系统稳定性；零点 $z_i$ 仅决定部分分式留数（幅值与相位），不改变自然响应形态（零极点重合对消除外）。

| 极点 $p_j$ 在 $s$ 平面上的位置 | 对应的冲激响应分量 $h_j(t)$ | 时域波形特征 | 网络稳定性判定 |
| :--- | :--- | :--- | :--- |
| 负实轴单极点 $p = -a\;(a>0)$ | $A\mathrm{e}^{-at}$ | 单调指数衰减 | **渐近稳定** |
| 左半平面共轭极点 $p = -a \pm \mathrm{j}\omega\;(a>0)$ | $A\mathrm{e}^{-at}\sin(\omega t + \theta)$ | 减幅振荡收敛至 0 | **渐近稳定** |
| 原点单极点 $p = 0$ | $A\varepsilon(t)$ | 恒定阶跃（不衰减亦不发散） | **临界稳定** |
| 虚轴共轭单极点 $p = \pm\mathrm{j}\omega$ | $A\sin(\omega t + \theta)$ | 等幅持续振荡（无损 LC 谐振） | **临界稳定** |
| 虚轴重极点（含原点重极点） | $At^k\varepsilon(t)$ 或 $At^k\sin(\omega t + \theta)$ | 随时间 $t$ 增长发散 | **不稳定** |
| 正实轴或右半平面极点 $\mathrm{Re}(p) > 0$ | $A\mathrm{e}^{at}$ 或 $A\mathrm{e}^{at}\sin(\omega t + \theta)$ | 指数或增幅振荡发散 | **不稳定** |

> **稳定性充要判据**：线性时不变网络**渐近稳定** $\iff$ $H(s)$ 的**全部极点严格位于左半 $s$ 平面**（所有 $\mathrm{Re}(p_j) < 0$）；若无右半平面极点，仅在虚轴上有**单极点**，则系统**临界稳定**；只要存在任一右半平面极点或虚轴重极点，系统即**不稳定**。
>
> - **无源 vs. 有源网络**：仅含正值 $R, L, C$ 的无源网络不会产生右半平面极点（含损耗 $R$ 时一般渐近稳定，纯无损 $LC$ 临界稳定）；含受控源/运放的有源反馈电路可能因增益过大将极点推入右半平面（如教材例 15-17 反馈 RC 电路 $H(s) = \dfrac{-A(1+sRC)}{sRC + (1-A)}$，其极点 $p = -\dfrac{1-A}{RC}$，仅当 $A < 1$ 时电路渐近稳定）。

---

## 15.5 $H(\mathrm{j}\omega)$ 与 $H(s)$ 的关系

对**渐近稳定**的线性时不变网络（所有极点 $\mathrm{Re}(p_j) < 0$）施加角频率为 $\omega$ 的正弦激励时，全响应由自由分量与稳态强制分量构成。因全部极点实部为负，当 $t \to \infty$ 时自由分量衰减为零，电路进入第 14 章所述的**正弦稳态**。此时将 $s$ 域运算电路中的复频率 $s$ 替换为虚轴上的 $\mathrm{j}\omega$，运算阻抗 $sL, \frac{1}{sC}$ 即化为相量阻抗 $\mathrm{j}\omega L, \frac{1}{\mathrm{j}\omega C}$，故：

$$
H(\mathrm{j}\omega) = H(s)\Big|_{s = \mathrm{j}\omega} \qquad \text{（前提：网络渐近稳定）}
$$

- **工程应用**：正弦稳态网络函数 $H(\mathrm{j}\omega)$ 是 $H(s)$ 在虚轴 $s = \mathrm{j}\omega$ 上取值的特例。已知冲激响应 $h(t)$ 时，可按 $h(t) \xrightarrow{\mathcal{L}} H(s) \xrightarrow{s=\mathrm{j}\omega} H(\mathrm{j}\omega) \xrightarrow{\dot{R}=H(\mathrm{j}\omega)\dot{E}} r_{\text{ss}}(t)$ 直接求正弦稳态响应，无需重画电路或做时域卷积。

---

## 15.6 零极点矢量法与频率特性

在渐近稳定网络的因式分解式中令 $s = \mathrm{j}\omega$：

$$
H(\mathrm{j}\omega) = H_0 \,\frac{\prod_{i=1}^{m}(\mathrm{j}\omega - z_i)}{\prod_{j=1}^{n}(\mathrm{j}\omega - p_j)}
$$

在 $s$ 平面上，复数 $(\mathrm{j}\omega - z_i)$ 表示**由零点 $z_i$ 指向虚轴动点 $\mathrm{j}\omega$ 的零点矢量** $\vec{M}_i = M_i\angle\psi_i$；复数 $(\mathrm{j}\omega - p_j)$ 表示**由极点 $p_j$ 指向虚轴动点 $\mathrm{j}\omega$ 的极点矢量** $\vec{N}_j = N_j\angle\phi_j$。由此得幅频与相频特性的几何表达：

$$
\lvert H(\mathrm{j}\omega)\rvert = \lvert H_0\rvert \,\frac{\prod_{i=1}^{m} \lvert \mathrm{j}\omega - z_i\rvert}{\prod_{j=1}^{n} \lvert \mathrm{j}\omega - p_j\rvert} = \lvert H_0\rvert \,\frac{\prod_{i=1}^{m} M_i}{\prod_{j=1}^{n} N_j}, \qquad \theta(\omega) = \arg H_0 + \sum_{i=1}^{m} \psi_i - \sum_{j=1}^{n} \phi_j
$$

**动点 $\mathrm{j}\omega$ 沿虚轴从 $0 \to +\infty$ 移动时的定性判读规律**：
- **极点抬峰**：当 $\mathrm{j}\omega$ 掠过紧邻虚轴的极点 $p_j = -\alpha + \mathrm{j}\omega_0$（$\alpha \ll \omega_0$）附近时，极点矢量模 $N_j$ 出现极小值 $\Rightarrow$ 幅频 $\lvert H(\mathrm{j}\omega)\rvert$ 产生尖锐**谐振峰**（越靠近虚轴，峰值越尖、$Q$ 值越高），相角 $\theta(\omega)$ 快速**滞后**（约下降 $180^\circ$）；
- **零点压谷**：当 $\mathrm{j}\omega$ 掠过紧邻虚轴的零点 $z_i$ 附近时，零点矢量模 $M_i$ 出现极小值 $\Rightarrow$ 幅频出现**凹谷（陷波）**；若零点正好落在虚轴 $\mathrm{j}\omega_z$ 上，则该频点完全零输出 $\lvert H(\mathrm{j}\omega_z)\rvert = 0$，相角跳变 $+180^\circ$；
- **高频趋势**：当 $\omega \to \infty$ 时，所有矢量模均趋于 $\omega$，故 $\lvert H(\mathrm{j}\omega)\rvert \propto \omega^{m-n}$——真分式（$n > m$）高频衰减至 0，呈现低通/带通衰减特性。
- **典型滤波器的零极点几何直观**：
  - **一阶 RC 低通** $H(s) = \dfrac{\omega_c}{s + \omega_c}$：无有限零点、负实轴单极点 $p_1 = -\omega_c$；$\omega = 0$ 时 $N_1 = \omega_c$ 得 $\lvert H\rvert = 1$，$\omega$ 增大时 $N_1 = \sqrt{\omega^2 + \omega_c^2}$ 单调拉长，幅频单调下降，相角从 $0^\circ$ 滞后至 $-90^\circ$。
  - **RLC 串联带通**（电阻输出）$H(s) = \dfrac{\frac{R}{L}s}{s^2 + \frac{R}{L}s + \frac{1}{LC}}$：原点单零点 $z_1 = 0$（直流阻断），左半平面一对共轭极点 $p_{1,2} = -\alpha \pm \mathrm{j}\omega_d$；动点经过 $\omega \approx \omega_0$ 时极点矢量最短而形成通带峰值，且 $\alpha = R/(2L)$ 越小（越近虚轴）选频越尖锐。

---

## 典型解题思路与分析步骤

1. **含非零初值动态电路全响应（运算法）**：先算换路前稳态 $u_C(0_-), i_L(0_-)$ $\rightarrow$ 画 $s$ 域运算电路（注意电容/电感附加源方向） $\rightarrow$ 用节点/网孔/戴维宁法解出象函数 $\rightarrow$ 若为假分式先长除，再部分分式展开查表得 $t \ge 0_+$ 时域全响应。
2. **分段延迟激励（脉冲/折线波）响应**：将激励用延时阶跃与斜坡函数线性组合表示（如矩形脉冲 $A[\varepsilon(t) - \varepsilon(t-t_0)]$） $\rightarrow$ 用延时性质写出 $E(s)$ $\rightarrow$ 保留 $\mathrm{e}^{-st_0}$ 因子不展开，先对其余有理部分做部分分式反演，最后逐项替换 $t \to t - t_0$ 并乘 $\varepsilon(t - t_0)$。
3. **稳定性判定与参数范围求解**：在零状态下求网络函数 $H(s)$ $\rightarrow$ 写出分母特征多项式 $B(s)$ $\rightarrow$ 令全部极点满足 $\mathrm{Re}(p_j) < 0$（对二阶标准式 $s^2 + a_1 s + a_0 = 0$ 充要条件为 $a_1 > 0$ 且 $a_0 > 0$）。
4. **已知 $h(t)$ 求任意激励零状态响应或正弦稳态响应**：先由 $H(s) = \mathcal{L}[h(t)]$ 恢复系统函数；若求任意零状态响应则算 $\mathcal{L}^{-1}[H(s)E(s)]$；若求正弦稳态响应且系统渐近稳定，直接令 $s = \mathrm{j}\omega$ 用相量法 $\dot{R} = H(\mathrm{j}\omega)\dot{E}$ 计算。

??? example "典型计算例题速览（含初值运算法与 $h(t) \to H(\mathrm{j}\omega)$）"
    **1. 含冲激激励与非零初值的二阶 RLC 串联电路**（教材例 15-12）
    RLC 串联电路中 $R = 6\,\Omega,\; L = 1\text{ H},\; C = 0.04\text{ F}$，初始状态 $u_C(0_-) = 1\text{ V},\; i_L(0_-) = 5\text{ A}$，激励 $u_S(t) = \delta(t)\text{ V}$，求 $i(t)$。

    - **解**：$U_S(s) = 1$，取串联 $s$ 域模型（电感串反极性源 $Li_L(0_-) = 5$，电容串同极性源 $u_C(0_-)/s = 1/s$），由 KVL 得：

    $$
    I(s) = \frac{U_S(s) + L i_L(0_-) - u_C(0_-)/s}{R + sL + \dfrac{1}{sC}} = \frac{1 + 5 - \dfrac{1}{s}}{6 + s + \dfrac{25}{s}} = \frac{6s - 1}{s^2 + 6s + 25} = \frac{6(s + 3) - 19}{(s + 3)^2 + 4^2}
    $$

    直接查表（无需复数留数）得：

    $$
    i(t) = \mathrm{e}^{-3t}\!\left(6\cos 4t - \frac{19}{4}\sin 4t\right)\varepsilon(t)\text{ A}
    $$

    **2. 由冲激响应求正弦稳态响应**（教材例 15-18）
    已知单位冲激电流源作用下网络冲激响应 $h(t) = 2\mathrm{e}^{-t}\cos 3t\;\varepsilon(t)$，求激励 $i_S(t) = 4\sqrt{2}\cos 2t\text{ A}$ 时的稳态响应 $u(t)$。

    - **解**：求 $H(s) = \mathcal{L}[2\mathrm{e}^{-t}\cos 3t] = \dfrac{2(s+1)}{(s+1)^2 + 9} = \dfrac{2(s+1)}{s^2 + 2s + 10}$，极点 $p_{1,2} = -1 \pm \mathrm{j}3$ 均在左半平面，网络渐近稳定；
    - 令 $s = \mathrm{j}2$，得 $H(\mathrm{j}2) = \dfrac{2(1 + \mathrm{j}2)}{-4 + \mathrm{j}4 + 10} = \dfrac{1 + \mathrm{j}2}{3 + \mathrm{j}2} \approx 0.620\angle 29.74^\circ\,\Omega$；
    - 故 $\dot{U} = H(\mathrm{j}2)\dot{I}_S = (0.620\angle 29.74^\circ)(4\angle 0^\circ) = 2.48\angle 29.74^\circ\text{ V}$，即 $u(t) = 2.48\sqrt{2}\cos(2t + 29.74^\circ)\text{ V}$。

!!! warning "高频易错点"
    1. **元件 $s$ 域附加电源极性画反**：电感串联源 $Li_L(0_-)$ 与 $U_L(s)$ **反极性**（$U_L = sLI_L - Li_L(0_-)$），电容串联源 $u_C(0_-)/s$ 与 $U_C(s)$ **同极性**（$U_C = \frac{1}{sC}I_C + \frac{u_C(0_-)}{s}$），且均使用 **$0_-$ 初值**而非 $0_+$。
    2. **盲目套用终值定理与初值定理**：若 $sF(s)$ 存在虚轴极点（如 $\sin\omega t$ 对应 $\pm\mathrm{j}\omega$）或右半平面极点，终值根本不存在，套用 $\lim_{s\to 0} sF(s)$ 会得出荒谬结果；若 $F(s)$ 为假分式（含冲激），初值定理不成立，须先长除分离整式项。
    3. **共轭复极点反演符号出错**：设 $k_1 = P + \mathrm{j}Q$ 对应极点 $-\alpha + \mathrm{j}\beta$，其原函数必为 $2\mathrm{e}^{-\alpha t}(P\cos\beta t \mathbf{-} Q\sin\beta t)$，虚部项前是**减号**；写极坐标 $2\lvert k_1\rvert\mathrm{e}^{-\alpha t}\cos(\beta t + \theta)$ 时须按 $P, Q$ 所在象限确定 $\theta = \arg k_1$，不可盲目套主值 $\arctan(Q/P)$。
    4. **混淆非零状态下的 $R(s)/E(s)$ 与网络函数 $H(s)$**：网络函数 $H(s)$ 必须在**零状态**下定义；存在初始储能时，$R(s) = R_{\text{zi}}(s) + H(s)E(s)$，不可把全响应象函数直接除以 $E(s)$ 当作 $H(s)$。
    5. **把“不含右半平面极点”误判为渐近稳定**：虚轴上的单极点仅为**临界稳定**，虚轴上的**重极点**（如 $1/s^2$）已经**不稳定**，二者均不能直接用 $H(\mathrm{j}\omega) = H(s)\big|_{s=\mathrm{j}\omega}$ 求稳态。

---

## 本章核心公式速查

| 知识点 | 核心公式 | 适用条件 / 备注 |
| :--- | :--- | :--- |
| **单边拉氏变换** | $F(s) = \int_{0_-}^{\infty} f(t)\mathrm{e}^{-st}\,\mathrm{d}t$ | $s = \sigma + \mathrm{j}\omega$，下限 $0_-$ 含 $t=0$ 冲激 |
| **微分与积分性质** | $\mathcal{L}[f'(t)] = sF(s) - f(0_-),\quad \mathcal{L}\!\left[\int_{0_-}^t f\mathrm{d}\tau\right] = \dfrac{F(s)}{s}$ | 带入 $0_-$ 初始条件，微积分化代数 |
| **时移与频移性质** | $\mathcal{L}[f(t-t_0)\varepsilon(t-t_0)] = \mathrm{e}^{-st_0}F(s),\quad \mathcal{L}[f(t)\mathrm{e}^{-at}] = F(s+a)$ | $t_0 > 0$ |
| **初值与终值定理** | $f(0_+) = \lim_{s\to\infty} sF(s),\qquad f(\infty) = \lim_{s\to 0} sF(s)$ | 初值需真分式；终值需 $sF(s)$ 极点全在左半平面 |
| **单极点 / 共轭极点留数** | $k_i = (s-p_i)F(s)\big\rvert_{s=p_i}$；$k_1 = P+\mathrm{j}Q \Rightarrow 2\mathrm{e}^{-\alpha t}(P\cos\beta t - Q\sin\beta t)$ | 假分式须先多项式长除 |
| **$r$ 重极点展开系数** | $k_i = \dfrac{1}{i!}\dfrac{\mathrm{d}^i}{\mathrm{d}s^i}\!\left[(s-p_0)^r F(s)\right]_{s=p_0}$ | 对应原函数项 $\dfrac{k_i}{(r-1-i)!}t^{r-1-i}\mathrm{e}^{p_0 t}$ |
| **电感 / 电容 $s$ 域 VCR** | $U_L = sLI_L - Li_L(0_-),\qquad U_C = \dfrac{1}{sC}I_C + \dfrac{u_C(0_-)}{s}$ | 关联参考方向；并联形式直接移项互换 |
| **网络函数与冲激响应** | $H(s) = \dfrac{R_{\text{zs}}(s)}{E(s)} = \mathcal{L}[h(t)],\qquad R_{\text{zs}}(s) = H(s)E(s)$ | 线性时不变、零状态、单一激励 |
| **稳定性与稳态桥梁** | 渐近稳定 $\iff \forall j,\;\mathrm{Re}(p_j) < 0 \implies H(\mathrm{j}\omega) = H(s)\big\rvert_{s=\mathrm{j}\omega}$ | 虚轴单极点临界稳定，重极点不稳定 |
| **零极点矢量法频率特性** | $\lvert H(\mathrm{j}\omega)\rvert = \lvert H_0\rvert\dfrac{\prod \lvert \mathrm{j}\omega - z_i\rvert}{\prod \lvert \mathrm{j}\omega - p_j\rvert},\quad \theta(\omega) = \arg H_0 + \sum\psi_i - \sum\phi_j$ | 近极点现峰、近零点现谷 |
