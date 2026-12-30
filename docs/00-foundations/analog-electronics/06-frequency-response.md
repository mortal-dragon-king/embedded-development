# 第6章 频率响应

!!! abstract "本章定位与核心脉络"
    实际放大电路对不同频率信号呈现出幅值衰减与相位偏移（线性频率失真）。本章从**单时间常数 RC 电路（高通/低通）与波特图**出发，沿“**低频区（外接耦合/旁路电容 $\rightarrow f_L$）$\rightarrow$ 高频区（器件极间电容 + 密勒定理 $\rightarrow f_H$）$\rightarrow$ 三组态带宽对比与展宽技术（Cascode / CC-CE）$\rightarrow$ 多级级联带宽收缩 $\rightarrow$ 时域瞬态响应（上升时间与顶降）**”的逻辑展开，是理解运放频补（第 8 章）与高速电路设计的关键桥梁。

---

## 6.1 单时间常数 RC 电路的频率响应

<figure class="ed-figure" markdown="span">
  ![图 6-1 单时间常数 RC 高通/低通电路与共集-共射（CC-CE）宽带组合放大电路](../../assets/analog/a06-rc-stc-ccce.svg)
  <figcaption>图 6-1 单时间常数 RC 高通/低通电路与共集-共射（CC-CE）宽带组合放大电路</figcaption>
</figure>

放大电路的频率响应由复电压增益（传递函数）$A_v(j\omega) = \lvert A_v(j\omega) \rvert e^{j\varphi(\omega)}$ 描述：
- **幅频响应**：常以对数增益 $20\lg\lvert A_v \rvert$（单位 $\text{dB}$）对 $\lg f$ 绘图；当幅值下降至中频增益的 $\dfrac{1}{\sqrt{2}}$（即下降 $3\text{ dB}$）时对应的频率称为**下限截止频率 $f_L$** 和**上限截止频率 $f_H$**，**通频带** $BW = f_H - f_L \approx f_H$（$f_H \gg f_L$）。
- **相频响应**：$\varphi(f)$ 随 $\lg f$ 变化的曲线。对数坐标下的幅频与相频折线图统称为**波特图（Bode Plot）**。

### 6.1.1 高通与低通单时间常数 RC 电路对比

| 特征项 | 单时间常数 RC 高通电路（决定低频特性） | 单时间常数 RC 低通电路（决定高频特性） |
| :--- | :--- | :--- |
| **传递函数 $A_v(jf)$** | $\dfrac{1}{1 - j(f_L / f)}$ | $\dfrac{1}{1 + j(f / f_H)}$ |
| **截止频率（$-3\text{ dB}$ 点）** | $f_L = \dfrac{1}{2\pi \tau_L} = \dfrac{1}{2\pi RC}$ | $f_H = \dfrac{1}{2\pi \tau_H} = \dfrac{1}{2\pi RC}$ |
| **幅频响应 $20\lg\lvert A_v \rvert$** | $-20\lg\sqrt{1 + (f_L / f)^2}$ | $-20\lg\sqrt{1 + (f / f_H)^2}$ |
| **波特图幅频渐近线** | $f < f_L$：$+20\text{ dB/dec}$；$f > f_L$：$0\text{ dB}$ | $f < f_H$：$0\text{ dB}$；$f > f_H$：$-20\text{ dB/dec}$ |
| **相频响应 $\varphi(f)$** | $+\arctan(f_L / f)$（超前 $0^\circ \sim +90^\circ$） | $-\arctan(f / f_H)$（滞后 $0^\circ \sim -90^\circ$） |
| **波特图相频折线近似** | $0.1f_L \to 10f_L$ 以 $-45^\circ/\text{dec}$ 从 $+90^\circ$ 降至 $0^\circ$ | $0.1f_H \to 10f_H$ 以 $-45^\circ/\text{dec}$ 从 $0^\circ$ 降至 $-90^\circ$ |
| **截止频率处精确值** | 增益 $-3\text{ dB}$，相位 $+45^\circ$ | 增益 $-3\text{ dB}$，相位 $-45^\circ$ |

> **波特图折线误差**：幅频折线在转折频率 $f_L$ 或 $f_H$ 处误差最大（约 $3\text{ dB}$），在 $0.5f_c$ 与 $2f_c$ 处仅约 $1\text{ dB}$；相频折线在 $0.1f_c$ 与 $10f_c$ 处误差最大，约 $5.7^\circ$。对于反相放大器（中频相移 $-180^\circ$），总相频曲线整体下移 $180^\circ$。

---

## 6.2 单管放大电路的低频响应

<figure class="ed-figure" markdown="span">
  ![图 6-2 阻容耦合放大电路低频、中频与高频三段完整波特图](../../assets/analog/a06-amp-bode.svg)
  <figcaption>图 6-2 阻容耦合放大电路低频、中频与高频三段完整波特图</figcaption>
</figure>

在**低频段**，晶体管内部极间电容（$\text{pF}$ 级）容抗极大可视为**开路**，而外接**耦合电容**（$C_1, C_2$）与**旁路电容**（$C_s$ 或 $C_e$，$\mu\text{F}$ 级）容抗增大不可忽略，导致增益下降与相位超前。

### 6.2.1 单管共源（CS）与共射（CE）电路的低频极点

记信号源内阻为 $R_{sig}$，求任意一个大电容 $C_k$ 对应的低频转折频率 $f_{Lk} = \dfrac{1}{2\pi R_{k0} C_k}$ 时，可将**其余大电容视为短路、独立输入源置零**，求从 $C_k$ 两端看进去的等效电阻 $R_{k0}$：

| 电容位置 | 共源极（CS）等效电阻 $R_{k0}$ | 共射极（CE）等效电阻 $R_{k0}$ | 说明 |
| :--- | :--- | :--- | :--- |
| **输入耦合电容 $C_1$** | $R_{sig} + R_g$ | $R_{sig} + (R_b \parallel r_{be})$ | 构成输入端高通网络 |
| **输出耦合电容 $C_2$** | $R_d + R_L$（忽略 $r_{ds}$） | $R_c + R_L$（忽略 $r_{ce}$） | 构成输出端高通网络 |
| **源/射极旁路电容 $C_s / C_e$** | $R_S \parallel \dfrac{1}{g_m}$ | $R_e \parallel \dfrac{r_{be} + (R_{sig} \parallel R_b)}{1 + \beta}$ | 等效电阻最小，**常决定主极点** |

> **旁路电容引入的零点**：旁路电容 $C_s$（或 $C_e$）除产生低频极点 $f_{L3}$ 外，还会引入一个零点 $f_Z = \dfrac{1}{2\pi R_S C_s}$（或 $\dfrac{1}{2\pi R_e C_e}$）。因 $R_S \gg 1/g_m$（或 $R_e \gg r_{be}/(1+\beta)$），通常 $f_Z \ll f_{L3}$，当 $f$ 降至 $f_Z$ 以下时增益趋于无旁路电容时的平坦下限，不再无限衰减。

### 6.2.2 多个低频电容时 $f_L$ 的工程估算

1. **主导极点法**：若某一极点（通常是旁路电容极点 $f_{L3}$）满足 $f_{L,\max} \ge 4 f_{L,\text{次大}}$，则系统下限频率近似等于该主导极点：$f_L \approx f_{L,\max}$。
2. **短路时间常数法（SCTC）与方和根近似**：当多个极点接近且无低频零点抵消时，常用以下两种估算式：

$$
f_L \approx \sqrt{f_{L1}^2 + f_{L2}^2 + f_{L3}^2} \qquad \text{或保守上限（SCTC）：}\; f_L \approx \sum_{k} \frac{1}{2\pi R_{k0} C_k} = f_{L1} + f_{L2} + f_{L3}
$$

工程设计中为避免 $C_e$ 容值过大，往往令 $f_{L3}$ 主导，而令 $f_{L1}, f_{L2}$ 远低于 $f_{L3}$。

---

## 6.3 单管放大电路的高频响应

在**高频段**，外接耦合与旁路电容可视为**短路**，而器件内部**极间结电容**与线路分布电容容抗变小，引起高频信号分流与反馈，导致增益滚降和相位滞后。

### 6.3.1 高频小信号模型与特征频率 $f_T$

<figure class="ed-figure" markdown="span">
  ![图 6-3 BJT 低频、高频完整模型与混合 π 模型演变（原书与 WUT 课件）](../../assets/analog/ch06/c06-01-bjt-hf-models.png)
  <figcaption>图 6-3 BJT 低频 H 参数简化模型、高频实际模型与高频混合 $\pi$ 小信号等效模型演变</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 6-4 MOSFET 物理极间电容与高频小信号 π 等效模型](../../assets/analog/ch06/c06-03-fet-hf-model.png)
  <figcaption>图 6-4 MOSFET 物理极间电容分布（$C_{gs}, C_{gd}, C_{sb}, C_{db}$）与衬底接源极时的高频小信号 $\pi$ 模型</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 6-5 分压式射极偏置共射电路的低频、中频与高频三段微变等效电路](../../assets/analog/ch06/c06-02-bjt-lfm-hf-equiv.png)
  <figcaption>图 6-5 基极分压式射极偏置共射放大电路在低频、中频与高频三频段对应的微变等效电路</figcaption>
</figure>

1. **MOSFET 高频小信号模型**：在低频模型基础上计入栅-源电容 $C_{gs}$、栅-漏交叠电容 $C_{gd}$ 与漏-衬底电容 $C_{db}$。令输出交流短路，定义电流增益 $\lvert A_i(jf) \rvert = \left\lvert \dfrac{\dot{I}_d}{\dot{I}_g} \right\rvert = 1$ 时的频率为**特征频率 $f_T$**：

$$
f_T = \frac{g_m}{2\pi (C_{gs} + C_{gd})}
$$

2. **BJT 混合 $\pi$ 高频小信号模型**：保留基区体电阻 $r_{bb'}$、发射结电阻 $r_{b'e}$、受控源 $g_m v_{b'e}$、发射结总电容 $C_{b'e}$（势垒电容与扩散电容之和，约数 $\text{pF}$ 至数十 $\text{pF}$）和集电结势垒电容 $C_{b'c}$（约零点几至数 $\text{pF}$）。
   - 共射输出交流短路电流增益：

$$
\dot{\beta}(jf) = \frac{\beta_0}{1 + j(f / f_\beta)}, \qquad f_\beta = \frac{1}{2\pi r_{b'e}(C_{b'e} + C_{b'c})}
$$

   - **特征频率 $f_T$**（$\lvert \dot{\beta}(jf_T) \rvert = 1$，手册必标参数，满足 $\beta_0 \gg 1$）：

$$
f_T \approx \beta_0 f_\beta = \frac{g_m}{2\pi (C_{b'e} + C_{b'c})} \quad \Longrightarrow \quad C_{b'e} \approx \frac{g_m}{2\pi f_T} - C_{b'c}
$$

> $f_T$ 随 $I_{CQ}$ 先升后降（$I_{CQ}$ 增大使 $g_m$ 增大，但过大引起大注入效应使 $f_T$ 下降）。

### 6.3.2 密勒定理（Miller Theorem）与单向化近似

<figure class="ed-figure" markdown="span">
  ![图 6-6 高频跨接反馈电容的密勒定理等效拆分示意](../../assets/analog/a06-highfreq-miller.svg)
  <figcaption>图 6-6 高频跨接反馈电容的密勒定理等效拆分示意</figcaption>
</figure>

若电容 $C$ 跨接在网络节点 1 与节点 2 之间，且节点间中频电压增益为 $K = \dfrac{\dot{V}_2}{\dot{V}_1}$，则在不改变两节点电流的前提下，可将跨接电容解耦为对地电容：

$$
C_M = (1 - K) C \;\;(\text{输入对地}), \qquad C_M' = \left(1 - \frac{1}{K}\right) C \;\;(\text{输出对地})
$$

在反相放大电路（CS/CE）中，$K = A_{vm} = -g_m R_L' < 0$，因此输入端等效密勒电容 $C_M = (1 + g_m R_L') C_{gd}$（或 $C_{b'c}$）被**放大了 $(1 + \lvert K \rvert)$ 倍**！这就是限制 CS/CE 上限频率的**密勒效应**。

### 6.3.3 共源（CS）与共射（CE）高频响应

1. **共源极（CS）放大电路**（设 $R_{eq,i} = R_{sig} \parallel R_g$，$R_L' = R_d \parallel R_L \parallel r_{ds}$）：
   - 利用密勒单向化近似，输入回路等效总电容 $C_i' = C_{gs} + (1 + g_m R_L') C_{gd}$，形成主导高频极点：

$$
f_{H1} = \frac{1}{2\pi R_{eq,i} \big[C_{gs} + (1 + g_m R_L') C_{gd}\big]}
$$

   - 输出回路极点 $f_{H2} = \dfrac{1}{2\pi R_L' (C_{gd}' + C_{db} + C_L)}$，其中 $C_{gd}' = \left(1 + \dfrac{1}{g_m R_L'}\right) C_{gd} \approx C_{gd}$。通常 $f_{H1} \ll f_{H2}$，故 $f_H \approx f_{H1}$。

2. **共射极（CE）放大电路**（设 $R_L' = R_c \parallel R_L \parallel r_{ce}$）：
   - 从内基极 $b'$ 与地之间看进去的等效输入电阻为 $R_{b'e}' = r_{b'e} \parallel \big[r_{bb'} + (R_{sig} \parallel R_b)\big]$；
   - $b'-e$ 间等效总电容 $C_\pi' = C_{b'e} + (1 + g_m R_L') C_{b'c}$，由此得高频主导极点（单极点近似）：

$$
f_H \approx \frac{1}{2\pi R_{b'e}' \big[C_{b'e} + (1 + g_m R_L') C_{b'c}\big]}
$$

   - **增益带宽积（$GBW$）**：对 CE 电路，当 $R_b \gg R_{sig}$ 时，中频源电压增益 $\lvert A_{vsm} \rvert = \dfrac{r_{b'e}}{r_{b'e} + r_{bb'} + R_{sig}} g_m R_L'$，两者乘积为：

$$
\lvert A_{vsm} \rvert \cdot f_H = \frac{g_m R_L'}{2\pi (R_{sig} + r_{bb'}) \big[C_{b'e} + (1 + g_m R_L') C_{b'c}\big]}
$$

   可见单纯增大 $R_L'$ 虽提高增益，却同步加剧密勒效应使 $f_H$ 下降；降低 $R_{sig}$ 与选用低 $r_{bb'}$、低 $C_{b'c}$、高 $f_T$ 器件才能从根本上提升增益带宽积。

3. **开路时间常数法（OCTC，精确估算多高频电容电路）**：令其余高频电容开路、输入独立源置零，求每个电容 $C_k$ 两端等效电阻 $R_{k0}$，总上限频率近似为：

$$
f_H \approx \frac{1}{2\pi \sum_k R_{k0} C_k}
$$

   （对 CS/CE 电路，求 $C_{gd}$ 或 $C_{b'c}$ 两端电阻 $R_{\mu 0}$ 时可得 $R_{\mu 0} = R_{eq,i} + R_L' + g_m R_{eq,i} R_L'$，自然包含密勒项且无需假设中频增益恒定！）

### 6.3.4 共栅/共基、共漏/共集高频响应及三组态对比

- **共栅（CG）/ 共基（CB）**：栅/基极交流接地，$C_{gd}$ / $C_{b'c}$ 直接跨接在输出端与地之间，**彻底消除密勒倍增效应**；且输入电阻极低（约 $1/g_m$），输入极点可达 $f_T$ 量级，输出极点 $f_{Ho} = \dfrac{1}{2\pi R_L'(C_{b'c} + C_L)}$ 也远高于 CE/CS。
- **共漏（CD）/ 共集（CC）**：中频电压增益 $K = A_{vm} \approx +1$，使跨接在输入与输出间的 $C_{gs}$ / $C_{b'e}$ 密勒等效电容 $(1 - K)C \approx 0$，高频特性良好，仅受 $C_{gd}$ / $C_{b'c}$ 与 $R_{sig}$ 制约。

#### 三种基本放大组态上限频率 $f_H$ 对比表

| 放大组态 | 跨接输入-输出的电容 | 密勒倍增效应 | 输入电阻 | 上限截止频率 $f_H$ 排序 |
| :--- | :--- | :--- | :--- | :--- |
| **共射（CE）/ 共源（CS）** | $C_{b'c}$ / $C_{gd}$ | **极强**，倍增 $(1 + g_m R_L')$ 倍 | 中 / 极高 | **最窄**（增益高但带宽受密勒限制） |
| **共集（CC）/ 共漏（CD）** | $C_{b'e}$ / $C_{gs}$ | **极弱**，$(1 - A_v) \approx 0$ | 高 / 极高 | **较宽**（受 $R_{sig}$ 与 $C_{b'c}/C_{gd}$ 制约） |
| **共基（CB）/ 共栅（CG）** | 无跨接反馈电容（几乎为零） | **无密勒效应** | 很低（$\approx 1/g_m$） | **最宽**（高频宽带电路首选） |

---

## 6.4 扩展通频带的方法

针对高频受限的两个主因（**密勒效应**与**高信号源内阻**），常用以下拓扑展宽上限频率 $f_H$：

1. **共源-共基（CS-CB）或共源-共栅（CS-CG，Cascode）电路**：
   - 下管（CS）提供高输入电阻与跨导电流 $g_{m1} v_i$，上管（CB/CG）为其提供极低的交流负载电阻 $R_{i2} \approx \dfrac{1}{g_{m2}}$；
   - 第一级电压增益降至 $\lvert A_{v1} \rvert = \dfrac{g_{m1}}{g_{m2}} \approx 1$（CS-CB 中因 BJT 跨导大甚至 $\lvert A_{v1} \rvert \ll 1$），从而将下管密勒电容从 $(1 + g_{m1} R_L')C_{gd1}$ 压缩至 $\approx 2C_{gd1}$；
   - 总中频增益仍保持 $\lvert A_{vm} \rvert \approx g_{m1} R_L'$，实现**高增益与宽频带兼得**。
2. **共集-共射（CC-CE）组合电路**：
   - 前级射极跟随器（CC）起阻抗变换作用，将较高的信号源内阻 $R_{sig}$ 降至极低的输出电阻 $R_{o1} \approx \dfrac{r_{be1} + R_{sig}'}{1+\beta_1}$ 去驱动后级 CE；
   - 极大减小后级 CE 的输入回路时间常数 $R_{b'e2}' C_{\pi 2}'$，显著提高 $f_H$，同时整体输入电阻高、总增益不损失。
3. **其他展宽手段**：引入**交流负反馈**（如 CE 保留未旁路小射极电阻 $R_e$，以牺牲中频增益换取带宽成倍展宽）、选用高 $f_T$ / 低 $C_{b'c}$ 器件。

---

## 6.5 多级放大电路的频率响应

多级放大电路的总传递函数等于各级传递函数的乘积：

$$
A_v(jf) = \prod_{k=1}^{n} A_{vk}(jf) \quad \Longrightarrow \quad 20\lg\lvert A_v \rvert = \sum_{k=1}^{n} 20\lg\lvert A_{vk} \rvert, \qquad \varphi(f) = \sum_{k=1}^{n} \varphi_k(f)
$$

因每级在截止频率处均衰减，级联后**总通频带必然比任一单级更窄**（$f_{L,\text{总}} > \max f_{Lk}$，$f_{H,\text{总}} < \min f_{Hk}$）。

### 6.5.1 $n$ 级完全相同单极点电路级联的带宽收缩公式

若 $n$ 级具有相同的单级截止频率 $f_{H1}$ 和 $f_{L1}$，令总幅值在 $f_{Hn}$ 处下降 $3\text{ dB}$，即 $\left(\dfrac{1}{\sqrt{1+(f_{Hn}/f_{H1})^2}}\right)^n = \dfrac{1}{\sqrt{2}}$，解得：

$$
f_{Hn} = f_{H1}\sqrt{2^{1/n} - 1}, \qquad f_{Ln} = \frac{f_{L1}}{\sqrt{2^{1/n} - 1}}
$$

| 级数 $n$ | $1$ | $2$ | $3$ | $4$ |
| :--- | :--- | :--- | :--- | :--- |
| **上限频率收缩因子** $\sqrt{2^{1/n}-1}$ | $1.000$ | $0.644$ | $0.510$ | $0.435$ |
| **下限频率扩展因子** $1/\sqrt{2^{1/n}-1}$ | $1.000$ | $1.554$ | $1.961$ | $2.299$ |

### 6.5.2 各级极点不同时的工程估算公式

- **主导极点情形**：若某一级极点远差于其余各级（如相差 $4$ 倍以上），则总 $f_H \approx f_{H,\min}$，总 $f_L \approx f_{L,\max}$。
- **一般多极点情形（级间无互载或已计入负载后的单级极点）**：

$$
f_L \approx 1.1\sqrt{\sum_{k=1}^{n} f_{Lk}^2}, \qquad \frac{1}{f_H} \approx 1.1\sqrt{\sum_{k=1}^{n} \frac{1}{f_{Hk}^2}}
$$

---

## 6.6 单级放大电路的瞬态响应

<figure class="ed-figure" markdown="span">
  ![图 6-7 单级放大电路阶跃瞬态响应：高频上升时间 tr 与低频平顶降落 δ](../../assets/analog/a06-transient-step.svg)
  <figcaption>图 6-7 单级放大电路阶跃瞬态响应：高频上升时间 tr 与低频平顶降落 δ</figcaption>
</figure>

给放大电路输入理想矩形脉冲（宽度 $t_p$），观测输出波形的**前沿上升时间**与**顶部降落**，可直接定量反映电路的高、低频响应特性：

1. **脉冲前沿（高频响应决定）——上升时间 $t_r$**：
   单位阶跃激励下，单极点低通网络输出为 $v_o(t) = V_{om}(1 - e^{-t/\tau_H})$。定义输出从稳态值 $10\%$ 上升到 $90\%$ 所需时间为**上升时间 $t_r$**：

$$
t_r = t_{0.9} - t_{0.1} = (\ln 9)\tau_H \approx 2.2 \tau_H = \frac{2.2}{2\pi f_H} \approx \frac{0.35}{f_H}
$$

   - 物理意义：$f_H$ 越高，高频分量通过越多，上升时间 $t_r$ 越短，波形前沿越陡峭。

2. **脉冲顶部（低频响应决定）——平顶降落（顶降）$\delta$**：
   在脉宽 $t_p \ll \tau_L$ 条件下，单极点高通网络输出按 $v_o(t) = V_{om} e^{-t/\tau_L}$ 缓慢衰减，定义相对顶降 $\delta$：

$$
\delta = \frac{V_{om} - v_o(t_p)}{V_{om}} = 1 - e^{-t_p / \tau_L} \approx \frac{t_p}{\tau_L} = 2\pi f_L t_p
$$

   - 物理意义：$f_L$ 越低（耦合/旁路电容越大），低频分量损失越少，平顶降落 $\delta$ 越小（要求无明显顶降时需满足 $f_L \ll \dfrac{1}{2\pi t_p}$）。

---

## 典型解题思路与分析步骤

1. **中频先行**：先按第 4/5 章方法求出静态工作点 $Q$、小信号参数（$g_m, r_{be}, r_{b'e}$）与中频电压增益 $A_{vm}$（及源增益 $A_{vsm}$），确认高频密勒倍增因子 $1 + \lvert A_{vm} \rvert$。
2. **分段解耦（低频 vs 高频互不干扰）**：
   - **求 $f_L$**：极间电容开路，逐个对 $C_1, C_2, C_e(C_s)$ 应用短路时间常数法（其余大电容短路，输入源置零），算出各电容两端电阻 $R_{k0}$ 及对应 $f_{Lk} = \dfrac{1}{2\pi R_{k0} C_k}$，再结合主导极点条件或 $\sqrt{\sum f_{Lk}^2}$ 合成 $f_L$。
   - **求 $f_H$**：外接大电容短路，将 BJT/MOSFET 替换为高频模型；若为 CE/CS 电路，优先用**密勒单向化**算出输入等效总电容 $C_i'$ 与输入等效电阻 $R_{eq,i}$（BJT 注意从 $b'$ 点看入 $R_{b'e}' = r_{b'e} \parallel (r_{bb'} + R_b \parallel R_{sig})$），求得主极点 $f_H$；必要时用开路时间常数法（OCTC）校核次极点。
3. **绘制完整波特图**：
   - 标定中频增益 $20\lg\lvert A_{vsm} \rvert$ 与中频相位（反相为 $-180^\circ$，同相为 $0^\circ$）；
   - 按各极点/零点从小到大排序，每过一极点斜率 $-20\text{ dB/dec}$，每过一零点斜率 $+20\text{ dB/dec}$；相频按各转折频率 $0.1f_c \sim 10f_c$ 区间 $\pm 45^\circ/\text{dec}$ 叠加绘制。

!!! warning "高频易错点"
    1. **BJT 高频计算漏掉 $r_{bb'}$ 或错用 $r_{be}$**：混合 $\pi$ 高频模型中 $C_{b'e}$ 与 $C_{b'c}$ 接在内基极 $b'$ 上，因此时间常数中的电阻必须是从 **$b'$ 点看进去**的 $R_{b'e}' = r_{b'e} \parallel \big[r_{bb'} + (R_{sig} \parallel R_b)\big]$，且密勒增益中的跨导乘积用 $g_m R_L'$（$v_{b'e}$ 到 $v_o$ 的增益），切勿把 $r_{bb'}$ 并到 $C_{b'e}$ 右侧或误用带 $R_{sig}$ 衰减后的 $A_{vsm}$！
    2. **求 $C_e$ 等效电阻 $R_{eq,e}$ 忘记折合基极电阻**：计算射极旁路电容 $C_e$ 的时间常数时，从发射极看入三极管的电阻是 $\dfrac{r_{be} + (R_{sig} \parallel R_b)}{1 + \beta}$，必须包含 $R_{sig} \parallel R_b$，且再与 $R_e$ 并联。
    3. **混淆 $f_T$ 与 $f_\beta$ 以及 $C_{b'e}$ 的反推公式**：$f_T \approx \beta_0 f_\beta = \dfrac{g_m}{2\pi(C_{b'e}+C_{b'c})}$；计算 $C_{b'e}$ 时应先算 $\dfrac{g_m}{2\pi f_T}$ 再减去 $C_{b'c}$，不可漏减或把 $f_T$ 当成共射放大器的 $f_H$。
    4. **多级放大器带宽收缩公式用反**：级联后带宽**变窄**，因此 $f_{Hn}$ 一定**小于** $f_{H1}$（乘以 $\sqrt{2^{1/n}-1} < 1$），而 $f_{Ln}$ 一定**大于** $f_{L1}$（除以 $\sqrt{2^{1/n}-1}$）。
    5. **反相放大器相频波特图漏加 $-180^\circ$**：共射/共源中频段本身反相（$-180^\circ$），低频区相位从 $-90^\circ$ 变到 $-180^\circ$（单极点），高频区从 $-180^\circ$ 滞后到 $-270^\circ$（单极点）。

---

## 本章核心公式速查

| 类别 | 公式 | 适用条件 / 说明 |
| :--- | :--- | :--- |
| **一阶高通/低通** | $f_L = \dfrac{1}{2\pi R C_L},\quad f_H = \dfrac{1}{2\pi R C_H}$ | $-3\text{ dB}$ 转折频率；斜率 $\pm 20\text{ dB/dec}$ |
| **CE 低频 $C_e$ 电阻** | $R_{eq,e} = R_e \parallel \dfrac{r_{be} + (R_{sig} \parallel R_b)}{1 + \beta},\quad f_{L3} = \dfrac{1}{2\pi R_{eq,e} C_e}$ | CS 电路对应为 $R_S \parallel \dfrac{1}{g_m}$ |
| **特征频率 $f_T$** | $f_T = \dfrac{g_m}{2\pi(C_{gs}+C_{gd})}\;(\text{MOS}),\quad f_T \approx \beta_0 f_\beta = \dfrac{g_m}{2\pi(C_{b'e}+C_{b'c})}\;(\text{BJT})$ | 短路电流增益降至 $1$ 的频率 |
| **密勒电容等效** | $C_M = (1 - K)C,\quad C_M' = \left(1 - \dfrac{1}{K}\right)C$ | 反相级 $K = -g_m R_L'$，输入倍增 $(1+g_m R_L')$ 倍 |
| **CE / CS 上限频率** | $f_H \approx \dfrac{1}{2\pi R_{b'e}'\big[C_{b'e}+(1+g_m R_L')C_{b'c}\big]}$ | $R_{b'e}' = r_{b'e} \parallel (r_{bb'} + R_b \parallel R_{sig})$；CS 换为 $R_{sig}\parallel R_g$ |
| **开路/短路时间常数** | $f_H \approx \dfrac{1}{2\pi \sum R_{k0}C_k}\;(\text{OCTC}),\quad f_L \approx \dfrac{1}{2\pi}\sum\dfrac{1}{R_{k0}C_k}\;(\text{SCTC})$ | 多电容高频/低频工程估算 |
| **$n$ 级相同级联** | $f_{Hn} = f_{H1}\sqrt{2^{1/n}-1},\quad f_{Ln} = \dfrac{f_{L1}}{\sqrt{2^{1/n}-1}}$ | 带宽随级数 $n$ 增加而收缩 |
| **单级瞬态响应** | $t_r \approx \dfrac{0.35}{f_H},\qquad \delta \approx 2\pi f_L t_p$ | $10\%\text{--}90\%$ 上升时间 $t_r$；脉宽 $t_p \ll \tau_L$ 时顶降 $\delta$ |
