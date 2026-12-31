# 第6章 频率响应

!!! abstract "本章定位与核心脉络"
    实际放大电路对不同频率信号呈现出幅值衰减与相位偏移（线性频率失真）。本章从**单时间常数 RC 电路（高通/低通）与波特图**出发，沿“**低频区（外接耦合/旁路电容 $\rightarrow f_L$）$\rightarrow$ 高频区（器件极间电容 + 密勒定理 $\rightarrow f_H$）$\rightarrow$ 三组态带宽对比与展宽技术（Cascode / CC-CE）$\rightarrow$ 多级级联带宽收缩 $\rightarrow$ 时域瞬态响应（上升时间与顶降）**”的逻辑展开，是理解运放频补（第 8 章）与高速电路设计的关键桥梁。

---

## 6.1 频率响应基本概念与单时间常数 RC 电路

<figure class="ed-figure" markdown="span">
  ![图 6-1 RC 耦合放大器与直接耦合放大器的幅频响应曲线及通频带对比](../../assets/analog/ch06/c06-04-rc-vs-direct-bw.png)
  <figcaption>图 6-1 阻容（RC）耦合放大器与直接耦合放大器的幅频响应与通频带对比（直接耦合 $f_L = 0$，武理 PPT）</figcaption>
</figure>

放大电路的频率响应由复电压增益（传递函数）$\dot{A}_v(jf) = \lvert \dot{A}_v(jf) \rvert \angle \varphi(f)$ 描述：

- **幅频响应**：常以对数增益 $20\lg\lvert \dot{A}_v \rvert$（单位 $\text{dB}$）对 $\lg f$ 绘图；当幅值下降至中频增益的 $\dfrac{1}{\sqrt{2}} \approx 0.707$（即下降 $3\text{ dB}$，功率减半）时对应的频率称为**下限截止频率 $f_L$** 和**上限截止频率 $f_H$**，**通频带** $BW = f_H - f_L \approx f_H$（$f_H \gg f_L$）。
- **三频段划分与失真本质**：
    - **低频区（$f < f_L$）**：外接耦合电容、旁路电容（大电容，$\mu\text{F}$ 级）容抗增大引起增益下降、相位超前；直接耦合电路无隔直电容故 $f_L = 0$；
    - **中频区（$f_L < f < f_H$）**：耦合/旁路电容视为短路，极间电容视为开路，增益与相移恒定；
    - **高频区（$f > f_H$）**：器件内部极间结电容与分布电容（小电容，$\text{pF}$ 级）容抗减小引起增益下降、相位滞后；
    - **频率失真（线性失真）vs 非线性失真**：频率失真发生在放大区，**只改变各已有频率分量的幅度和相位、不产生新频率分量**；非线性失真由器件进入截止/饱和或传输特性非线性引起，**会产生原信号不存在的新谐波分量**。

### 6.1.1 高通与低通单时间常数 RC 电路对比与折线波特图

<figure class="ed-figure" markdown="span">
  ![图 6-2 单时间常数 RC 高通折线波特图（左）与 RC 低通电路及折线波特图（中/右）](../../assets/analog/ch06/c06-05-rc-hpf-lpf-bode.png)
  <figcaption>图 6-2 RC 高通折线波特图（左：低频模型）与 RC 低通电路及折线波特图（中/右：高频模型，武理 PPT）</figcaption>
</figure>

| 特征项 | 单时间常数 RC 高通电路（决定低频特性） | 单时间常数 RC 低通电路（决定高频特性） |
| :--- | :--- | :--- |
| **传递函数 $A_v(jf)$** | $\dfrac{1}{1 - j(f_L / f)}$ | $\dfrac{1}{1 + j(f / f_H)}$ |
| **截止频率（$-3\text{ dB}$ 点）** | $f_L = \dfrac{1}{2\pi \tau_L} = \dfrac{1}{2\pi RC}$ | $f_H = \dfrac{1}{2\pi \tau_H} = \dfrac{1}{2\pi RC}$ |
| **幅频响应 $20\lg\lvert A_v \rvert$** | $-20\lg\sqrt{1 + (f_L / f)^2}$ | $-20\lg\sqrt{1 + (f / f_H)^2}$ |
| **波特图幅频渐近线** | $f < f_L$：$+20\text{ dB/dec}$；$f > f_L$：$0\text{ dB}$ | $f < f_H$：$0\text{ dB}$；$f > f_H$：$-20\text{ dB/dec}$ |
| **相频响应 $\varphi(f)$** | $+\arctan(f_L / f)$（超前 $0^\circ \sim +90^\circ$） | $-\arctan(f / f_H)$（滞后 $0^\circ \sim -90^\circ$） |
| **波特图相频折线近似** | $0.1f_L \to 10f_L$ 以 $-45^\circ/\text{dec}$ 从 $+90^\circ$ 降至 $0^\circ$ | $0.1f_H \to 10f_H$ 以 $-45^\circ/\text{dec}$ 从 $0^\circ$ 降至 $-90^\circ$ |
| **截止频率处精确值** | 增益 $-3\text{ dB}$，相位 $+45^\circ$ | 增益 $-3\text{ dB}$，相位 $-45^\circ$ |

> **单时间常数 RC 电路传递函数与波特图渐近线严格推导（康华光第 7 版 §6.1.2）**：
> - **RC 低通电路**（$R$ 串联、$C$ 并联输出）：在正弦稳态相量域，由分压公式令 $\tau_H = RC$、$f_H = \dfrac{1}{2\pi RC}$：
>
> $$
> \dot{A}_v(jf) = \frac{\dot{V}_o}{\dot{V}_i} = \frac{\dfrac{1}{j\omega C}}{R + \dfrac{1}{j\omega C}} = \frac{1}{1 + j\omega RC} = \frac{1}{1 + j\dfrac{f}{f_H}}
> $$
>
>   由此拆出对数幅频增益与相频响应：
>
> $$
> 20\lg\lvert \dot{A}_v(jf) \rvert = -20\lg\sqrt{1 + \left(\frac{f}{f_H}\right)^2} = -10\lg\left[1 + \left(\frac{f}{f_H}\right)^2\right], \qquad \varphi(f) = -\arctan\left(\frac{f}{f_H}\right)
> $$
>
>   - 当 $f \ll f_H$ 时，$1+(f/f_H)^2 \approx 1 \implies 20\lg\lvert\dot{A}_v\rvert \approx 0\,\text{dB}$；
>   - 当 $f \gg f_H$ 时，$1+(f/f_H)^2 \approx (f/f_H)^2 \implies 20\lg\lvert\dot{A}_v\rvert \approx -20\lg(f/f_H)$，频率每升高 10 倍（1 dec），增益下降 $20\,\text{dB}$（斜率 $-20\,\text{dB/dec}$）；
>   - 两条渐近线交于 $f = f_H$（转折频率），该点精确增益为 $-10\lg 2 = -3.01\,\text{dB}$（故折线误差最大为 $3\,\text{dB}$），相位精确值 $-\arctan 1 = -45^\circ$；在 $0.1f_H$ 处真实相位为 $-\arctan(0.1) = -5.71^\circ$（折线取 $0^\circ$，最大误差 $5.7^\circ$）。
> - **RC 高通电路**（$C$ 串联、$R$ 并联输出）：令 $\tau_L = RC$、$f_L = \dfrac{1}{2\pi RC}$，由分压公式：
>
> $$
> \dot{A}_v(jf) = \frac{R}{R + \dfrac{1}{j\omega C}} = \frac{1}{1 + \dfrac{1}{j\omega RC}} = \frac{1}{1 - j\dfrac{f_L}{f}}
> $$
>
>   故 $20\lg\lvert\dot{A}_v\rvert = -20\lg\sqrt{1+(f_L/f)^2}$，$\varphi(f) = +\arctan(f_L/f)$；$f \ll f_L$ 时 $20\lg\lvert\dot{A}_v\rvert \approx +20\lg(f/f_L)$（斜率 $+20\,\text{dB/dec}$）。对于反相放大器（中频相移 $-180^\circ$），总相频曲线整体下移 $180^\circ$。

---

## 6.2 单管放大电路的低频响应与全频段波特图

<figure class="ed-figure" markdown="span">
  ![图 6-3 单级反相放大电路（左，中频 -180°）与单级同相放大电路（右，中频 0°）全频段折线波特图](../../assets/analog/ch06/c06-06-fullband-bode-inv-noninv.png)
  <figcaption>图 6-3 单级阻容耦合反相放大器（左：中频相移 $-180^\circ$）与同相放大器（右：中频相移 $0^\circ$）全频段折线波特图（武理 PPT）</figcaption>
</figure>

单级基本共射（或共源）放大电路的全频段传递函数可统一写成中频增益乘以低频高通因子与高频低通因子的形式：

$$
\dot{A}_{vs}(jf) = \frac{\dot{A}_{vsm}}{\left(1 - j\dfrac{f_L}{f}\right)\left(1 + j\dfrac{f}{f_H}\right)}
$$

在**低频段**，晶体管内部极间电容（$\text{pF}$ 级）容抗极大可视为**开路**，而外接**耦合电容**（$C_1, C_2$）与**旁路电容**（$C_s$ 或 $C_e$，$\mu\text{F}$ 级）容抗增大不可忽略，导致增益下降与相位超前。

### 6.2.1 单管共源（CS）与共射（CE）电路的低频极点

记信号源内阻为 $R_{sig}$，求任意一个大电容 $C_k$ 对应的低频转折频率 $f_{Lk} = \dfrac{1}{2\pi R_{k0} C_k}$ 时，可将**其余大电容视为短路、独立输入源置零**，求从 $C_k$ 两端看进去的等效电阻 $R_{k0}$：

| 电容位置 | 共源极（CS）等效电阻 $R_{k0}$ | 共射极（CE）等效电阻 $R_{k0}$ | 说明 |
| :--- | :--- | :--- | :--- |
| **输入耦合电容 $C_1$** | $R_{sig} + R_g$ | $R_{sig} + (R_b \parallel r_{be})$ | 构成输入端高通网络 |
| **输出耦合电容 $C_2$** | $R_d + R_L$（忽略 $r_{ds}$） | $R_c + R_L$（忽略 $r_{ce}$） | 构成输出端高通网络 |
| **源/射极旁路电容 $C_s / C_e$** | $R_S \parallel \dfrac{1}{g_m}$ | $R_e \parallel \dfrac{r_{be} + (R_{sig} \parallel R_b)}{1 + \beta}$ | 等效电阻最小，**常决定主极点** |

> **射极旁路电容 $C_e$ 低频极点 $f_{L3}$ 与零点 $f_Z$ 的严格推导（康华光第 7 版 §6.2）**：
> 设 $C_1, C_2$ 足够大视为短路，仅保留 $C_e$ 与 $R_e$ 并联，其复阻抗为 $Z_e(jf) = R_e \parallel \dfrac{1}{j\omega C_e} = \dfrac{R_e}{1 + j\omega R_e C_e}$。记基极戴维南等效源电阻 $R_{sig}' = R_{sig} \parallel R_b$（等效源压 $\dot{V}_s' = \dfrac{R_b}{R_{sig}+R_b}\dot{V}_s$），则含 $Z_e$ 时的源电压增益为：
>
> $$
> \dot{A}_{vs}(jf) = -\frac{\beta R_L' \cdot \dfrac{R_b}{R_{sig}+R_b}}{R_{sig}' + r_{be} + (1+\beta)Z_e(jf)} = -\frac{\beta R_L' \cdot \dfrac{R_b}{R_{sig}+R_b}}{R_{sig}' + r_{be} + \dfrac{(1+\beta)R_e}{1 + j\omega R_e C_e}}
> $$
>
> 分子分母同乘 $(1 + j\omega R_e C_e)$，再将分母常数项和 $j\omega$ 项分别合并，提出中频增益 $\dot{A}_{vsm} = -\dfrac{\beta R_L'}{R_{sig}'+r_{be}}\dfrac{R_b}{R_{sig}+R_b}$：
>
> $$
> \dot{A}_{vs}(jf) = \dot{A}_{vsm} \cdot \frac{1 + j\omega R_e C_e}{\left[1 + \dfrac{(1+\beta)R_e}{R_{sig}'+r_{be}}\right] + j\omega R_e C_e} = \dot{A}_{vsm} \cdot \frac{j\omega R_e C_e + 1}{j\omega R_e C_e + \dfrac{R_e}{R_{eq,e}}} \cdot \frac{R_e}{R_{eq,e}} \cdot \frac{R_{eq,e}}{R_e} = \dot{A}_{vsm} \cdot \frac{1 + \dfrac{1}{j\omega R_e C_e}}{1 + \dfrac{1}{j\omega R_{eq,e} C_e}}
> $$
>
> 化为标准频率形式：
>
> $$
> \dot{A}_{vs}(jf) = \dot{A}_{vsm} \cdot \frac{1 - j\dfrac{f_Z}{f}}{1 - j\dfrac{f_{L3}}{f}}, \qquad f_Z = \frac{1}{2\pi R_e C_e}, \qquad f_{L3} = \frac{1}{2\pi R_{eq,e} C_e}
> $$
>
> 其中 $R_{eq,e} = \dfrac{R_e}{1 + \dfrac{(1+\beta)R_e}{R_{sig}'+r_{be}}} = R_e \parallel \dfrac{r_{be} + (R_{sig}\parallel R_b)}{1 + \beta}$。因 $R_e \gg r_{be}/(1+\beta)$，必有 $f_Z \ll f_{L3}$：当 $f$ 降至 $f_Z$ 以下时增益趋于无旁路电容时的平坦下限，不再无限衰减。同理可得 CS 电路 $C_s$ 对应 $f_Z = \dfrac{1}{2\pi R_S C_s}$、$f_{L3} = \dfrac{1}{2\pi(R_S\parallel \frac{1}{g_m})C_s}$。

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

2. **BJT 混合 $\pi$ 高频小信号模型及 $\dot{\beta}(jf), f_\beta, f_T$ 严格推导**：
    保留基区体电阻 $r_{bb'}$、发射结电阻 $r_{b'e}$、受控源 $g_m v_{b'e}$、发射结总电容 $C_{b'e}$（势垒电容与扩散电容之和，约数 $\text{pF}$ 至数十 $\text{pF}$）和集电结势垒电容 $C_{b'c}$（约零点几至数 $\text{pF}$）。
    - **共射短路电流增益 $\dot{\beta}(jf)$ 推导**：令输出端 $c\text{-}e$ 交流短路（$\dot{V}_{ce} = 0$），此时 $C_{b'c}$ 右端接交流地，与 $C_{b'e}, r_{b'e}$ 完全并联在 $b'\text{-}e$ 间。列写节点 $b'$ 与输出端 $c$ 的相量电流方程：

        $$
        \dot{I}_b = \dot{V}_{b'e}\left[\frac{1}{r_{b'e}} + j\omega(C_{b'e} + C_{b'c})\right], \qquad \dot{I}_c = g_m \dot{V}_{b'e} - j\omega C_{b'c}\dot{V}_{b'e} \approx g_m \dot{V}_{b'e}
        $$

        （工程高频段内仍有 $g_m \gg \omega C_{b'c}$，故忽略前馈电流 $j\omega C_{b'c}\dot{V}_{b'e}$。）两式相除并利用低频恒等式 $\beta_0 = g_m r_{b'e}$：

        $$
        \dot{\beta}(jf) = \left.\frac{\dot{I}_c}{\dot{I}_b}\right|_{\dot{V}_{ce}=0} = \frac{g_m r_{b'e}}{1 + j\omega r_{b'e}(C_{b'e} + C_{b'c})} = \frac{\beta_0}{1 + j(f / f_\beta)}, \qquad f_\beta = \frac{1}{2\pi r_{b'e}(C_{b'e} + C_{b'c})}
        $$

    - **特征频率 $f_T$ 推导**：定义 $\lvert \dot{\beta}(jf_T) \rvert = 1$，则：

        $$
        \frac{\beta_0}{\sqrt{1 + (f_T / f_\beta)^2}} = 1 \;\Longrightarrow\; f_T = f_\beta\sqrt{\beta_0^2 - 1} \xrightarrow{\beta_0 \gg 1} \beta_0 f_\beta = \frac{g_m r_{b'e}}{2\pi r_{b'e}(C_{b'e} + C_{b'c})} = \frac{g_m}{2\pi (C_{b'e} + C_{b'c})}
        $$

        由此可从器件手册给定的 $f_T$ 与 $C_{b'c}$ 反推内部发射结电容：

        $$
        C_{b'e} \approx \frac{g_m}{2\pi f_T} - C_{b'c}
        $$

> $f_T$ 随 $I_{CQ}$ 先升后降（$I_{CQ}$ 增大使 $g_m$ 增大，但过大引起大注入效应使 $f_T$ 下降）。

#### 教材高频器件参数速查（表 6.3.1 & 表 6.3.2，康华光第7版 p.204~205）

**表 6.3.1 几种 MOS 管高频相关参数**（手册给出 $C_{iss}, C_{oss}, C_{rss}=C_{gd}$，换算关系：$C_{ds} = C_{oss} - C_{gd}$， $C_{gs} = C_{iss} - C_{gd}$）：

| 型号 | $C_{gd}$/pF | $C_{oss}$/pF | $C_{iss}$/pF | $t_{on}$/ns | $t_r$/ns | $t_{off}$/ns | $t_f$/ns |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **2N7000 / BS270** | 4 | 11 | 20 | $<10$ | — | $<10$ | — |
| **FQNL2N50B** | 4 | 30 | 180 | 6 | 25 | 10 | 20 |
| **BSR202N** | 40 | 278 | 863 | 8.8 | 16.7 | 19 | 3.7 |
| **BSS83P（PMOS）** | 7 | 19 | 62 | 23 | 71 | 56 | 61 |
| **CEM2281（PMOS）** | 200 | 295 | 2035 | 11 | 10 | 356 | 110 |

**表 6.3.2 几种 BJT 高频相关参数**：

| 型号 | 特征频率 $f_T$/MHz | $C_{b'c}$ ($C_c$)/pF | $C_{b'e}$ ($C_e$)/pF | $t_d$/ns | $t_r$/ns | $t_s$/ns | $t_f$/ns |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **2N3904（NPN）** | 300 | 4 | 8 | $<35$ | $<35$ | $<200$ | $<50$ |
| **2N3906（PNP）** | $>250$ | 4.5 | 10 | $<35$ | $<35$ | $<225$ | $<75$ |
| **9013（NPN）** | $>150$ | — | — | — | — | — | — |
| **9015（PNP）** | 190 | 4.5 | — | — | — | — | — |
| **9018（高频 NPN）** | **1100** | **1.3** | — | — | — | — | — |

### 6.3.2 密勒定理（Miller Theorem）与单向化近似

<figure class="ed-figure" markdown="span">
  ![图 6-6 高频跨接反馈电容的密勒定理等效拆分示意](../../assets/analog/a06-highfreq-miller.svg)
  <figcaption>图 6-6 高频跨接反馈电容的密勒定理等效拆分示意</figcaption>
</figure>

若电容 $C$（或任意阻抗 $Z$）跨接在网络节点 1 与节点 2 之间，且节点间电压增益为 $K = \dfrac{\dot{V}_2}{\dot{V}_1}$，则流离节点 1 与流离节点 2 进入跨接电容的电流分别为：

$$
\dot{I}_1 = (\dot{V}_1 - \dot{V}_2) j\omega C = \dot{V}_1 \cdot j\omega(1 - K)C, \qquad \dot{I}_2 = (\dot{V}_2 - \dot{V}_1) j\omega C = \dot{V}_2 \cdot j\omega\left(1 - \frac{1}{K}\right)C
$$

因此，只要保证外部节点 1 和节点 2 的电流 $\dot{I}_1, \dot{I}_2$ 完全不变，即可将跨接电容 $C$ 严格解耦为两个对地电容：

$$
C_M = (1 - K) C \;\;(\text{输入对地}), \qquad C_M' = \left(1 - \frac{1}{K}\right) C \;\;(\text{输出对地})
$$

在反相放大电路（CS/CE）中，用中频增益 $K = A_{vm} = -g_m R_L' < 0$ 作单向化近似，输入端等效密勒电容 $C_M = (1 + g_m R_L') C_{gd}$（或 $C_{b'c}$）被**放大了 $(1 + \lvert K \rvert)$ 倍**！这就是限制 CS/CE 上限频率的**密勒效应**。

### 6.3.3 共源（CS）与共射（CE）高频响应

1. **共源极（CS）放大电路**（设 $R_{eq,i} = R_{sig} \parallel R_g$，$R_L' = R_d \parallel R_L \parallel r_{ds}$）：
    - 利用密勒单向化近似，输入回路等效总电容 $C_i' = C_{gs} + (1 + g_m R_L') C_{gd}$，与输入端戴维南电阻 $R_{eq,i}$ 构成一阶 RC 低通网络，形成主导高频极点：

        $$
        f_{H1} = \frac{1}{2\pi R_{eq,i} \big[C_{gs} + (1 + g_m R_L') C_{gd}\big]}
        $$

    - 输出回路极点 $f_{H2} = \dfrac{1}{2\pi R_L' (C_{gd}' + C_{db} + C_L)}$，其中 $C_{gd}' = \left(1 + \dfrac{1}{g_m R_L'}\right) C_{gd} \approx C_{gd}$。通常 $f_{H1} \ll f_{H2}$，故 $f_H \approx f_{H1}$。

2. **共射极（CE）放大电路高频传递函数严格推导**（设 $R_L' = R_c \parallel R_L \parallel r_{ce}$）：
    - 先对跨接在 $b'\text{-}c$ 间的 $C_{b'c}$ 应用密勒单向化（$K = \dot{V}_o / \dot{V}_{b'e} = -g_m R_L'$），得到 $b'\text{-}e$ 间总电容：

        $$
        C_\pi' = C_{b'e} + (1 + g_m R_L') C_{b'c}
        $$

    - 将电容 $C_\pi'$ 左侧网络（含 $\dot{V}_s, R_{sig}, R_b, r_{bb'}, r_{b'e}$）对内基极 $b'$ 与地之间作**戴维南等效**（记 $R_{sig}' = R_{sig}\parallel R_b$）：

        $$
        \dot{V}_{b'e,\text{oc}} = \frac{r_{b'e}}{r_{b'e} + r_{bb'} + R_{sig}'} \cdot \frac{R_b}{R_{sig}+R_b} \dot{V}_s, \qquad R_{b'e}' = r_{b'e} \parallel \big(r_{bb'} + R_{sig}'\big)
        $$

    - 接回电容 $C_\pi'$，构成典型 RC 低通电路，故 $\dot{V}_{b'e} = \dfrac{\dot{V}_{b'e,\text{oc}}}{1 + j\omega R_{b'e}' C_\pi'}$；再乘以 $-g_m R_L'$ 得高频段源电压增益：

        $$
        \dot{A}_{vs}(jf) = \frac{-g_m R_L' \dot{V}_{b'e}}{\dot{V}_s} = \frac{\dot{A}_{vsm}}{1 + j(f / f_H)}, \qquad f_H \approx \frac{1}{2\pi R_{b'e}' \big[C_{b'e} + (1 + g_m R_L') C_{b'c}\big]}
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

#### 表 6.3.3 FET 和 BJT 基本放大电路的频率响应特点（康华光第7版原书 p.214）

| 项目 | 反相电压放大电路 | 电流跟随器 | 电压跟随器 |
| :--- | :---: | :---: | :---: |
| **通用组态示意图** | ![反相电压放大电路](../../assets/analog/ch06/img_633_inv.png) | ![电流跟随器](../../assets/analog/ch06/img_633_cf.png) | ![电压跟随器](../../assets/analog/ch06/img_633_vf.png) |
| **电路名称** | 共源极（CS） / 共射极（CE） | 共栅极（CG） / 共基极（CB） | 共漏极（CD） / 共集电极（CC） |
| **跨接电容与密勒效应** | $C_{gd}$ / $C_{b'c}$，密勒倍增 $(1 + g_m R_L')$ 倍 | **基本不存在密勒等效电容** | $(1 - A_v) \approx 0$，密勒效应很小 |
| **高频带宽与增益特点** | **密勒等效电容大、上限频率最低**，通带源电压增益最高 | **上限频率较高**，通带源电压增益小于反相电路（高频宽带首选） | 通带源电压增益最低（$\approx 1$），**上限频率最高** |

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

### 6.5.1 $n$ 级完全相同单极点电路级联的带宽收缩公式（严格推导）

若 $n$ 级具有相同的单级截止频率 $f_{H1}$ 和 $f_{L1}$，则高频总增益模与低频总增益模分别为：

$$
\left\lvert \frac{\dot{A}_v(jf)}{A_{vm}} \right\rvert_{\text{高频}} = \left[\frac{1}{\sqrt{1 + (f / f_{H1})^2}}\right]^n, \qquad \left\lvert \frac{\dot{A}_v(jf)}{A_{vm}} \right\rvert_{\text{低频}} = \left[\frac{1}{\sqrt{1 + (f_{L1} / f)^2}}\right]^n
$$

按 $-3\text{ dB}$ 截止频率定义，令总幅值在 $f = f_{Hn}$ 与 $f = f_{Ln}$ 处分别等于 $\dfrac{1}{\sqrt{2}}$：

$$
\left[1 + \left(\frac{f_{Hn}}{f_{H1}}\right)^2\right]^{n/2} = \sqrt{2} \;\Longrightarrow\; 1 + \left(\frac{f_{Hn}}{f_{H1}}\right)^2 = 2^{1/n} \;\Longrightarrow\; f_{Hn} = f_{H1}\sqrt{2^{1/n} - 1}
$$

$$
\left[1 + \left(\frac{f_{L1}}{f_{Ln}}\right)^2\right]^{n/2} = \sqrt{2} \;\Longrightarrow\; \left(\frac{f_{L1}}{f_{Ln}}\right)^2 = 2^{1/n} - 1 \;\Longrightarrow\; f_{Ln} = \frac{f_{L1}}{\sqrt{2^{1/n} - 1}}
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

1. **脉冲前沿（高频响应决定）——上升时间 $t_r$ 的严格推导**：
    单位阶跃激励下，单极点低通网络输出为 $v_o(t) = V_{om}(1 - e^{-t/\tau_H})$（其中 $\tau_H = \dfrac{1}{2\pi f_H}$）。分别令 $v_o(t_{0.1}) = 0.1 V_{om}$ 与 $v_o(t_{0.9}) = 0.9 V_{om}$：

    $$
    1 - e^{-t_{0.1}/\tau_H} = 0.1 \;\Longrightarrow\; t_{0.1} = \tau_H \ln\frac{1}{0.9}, \qquad 1 - e^{-t_{0.9}/\tau_H} = 0.9 \;\Longrightarrow\; t_{0.9} = \tau_H \ln\frac{1}{0.1}
    $$

    相减即得 $10\% \to 90\%$ **上升时间 $t_r$**：

    $$
    t_r = t_{0.9} - t_{0.1} = \tau_H \ln\frac{0.9}{0.1} = (\ln 9)\tau_H \approx 2.197 \tau_H = \frac{2.197}{2\pi f_H} \approx \frac{0.35}{f_H}
    $$

    - 物理意义：$f_H$ 越高，高频分量通过越多，上升时间 $t_r$ 越短，波形前沿越陡峭。

2. **脉冲顶部（低频响应决定）——平顶降落（顶降）$\delta$ 的严格推导**：
    在平顶阶段，单极点高通网络输出按指数衰减 $v_o(t) = V_{om} e^{-t/\tau_L}$（其中 $\tau_L = \dfrac{1}{2\pi f_L}$）。对脉宽 $t_p \ll \tau_L$ 利用泰勒展开 $e^{-x} \approx 1 - x$，得相对顶降 $\delta$：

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

## 常见疑难问题解答（辅导书精粹）

<figure class="ed-figure" markdown="span">
  ![图 6-8 辅导书原图：共基极放大电路及其高频简化小信号模型（开路时间常数法示范）](../../assets/analog/guide/g06-01-cb-octc-qa.png)
  <figcaption>图 6-8 辅导书原图：共基极放大电路（左）与用于时间常数法估算 $f_H$ 的高频简化模型（右，图 6.2.1）</figcaption>
</figure>

### Q1：放大电路的通频带是否越宽越好？
**不是！** 通频带过窄会产生频率失真，但过宽会让更多高频带外热噪声和电磁干扰进入系统，严重恶化**信噪比（SNR）**甚至引发寄生振荡。工程上理想的通频带应满足：**$f_L$ 略低于有用信号的最低频率，$f_H$ 略高于有用信号的最高频率**。

### Q2：除密勒定理外，如何用“时间常数法”快速估算多电容电路的上/下限频率？（图 6-8 示范）
以共基极电路（图 6-8 右）为例：高频简化模型中有两个相互独立的电容 $C_{b'e}$ 与 $C_{b'c}$，直接求各自所在回路的等效电阻（**求某电容电阻时，其余高频极间电容视为开路**）：

- $C_{b'e}$ 所在输入回路：$\tau_1 = (R_{si}\parallel R_e\parallel r_e)C_{b'e} \implies f_{H1} = \dfrac{1}{2\pi(R_{si}\parallel R_e\parallel r_e)C_{b'e}}$；
- $C_{b'c}$ 所在输出回路：$\tau_2 = R_L' C_{b'c} = (R_c\parallel R_L)C_{b'c} \implies f_{H2} = \dfrac{1}{2\pi(R_c\parallel R_L)C_{b'c}}$；
- 若两转折频率相差 $4$ 倍以上，**取较小者**直接作为 $f_H$；若二者接近，则由主极点/根和方公式 $\dfrac{1}{f_H} \approx \sqrt{\dfrac{1}{f_{H1}^2} + \dfrac{1}{f_{H2}^2}}$ 或 $\dfrac{1}{f_H} \approx 2\pi(\tau_1 + \tau_2)$ 合成。

## 经典习题与综合例题精解

<figure class="ed-figure" markdown="span">
  ![图 6-9 辅导书原图：第 6 章经典习题电路（题 6.3.1 低频响应、题 6.4.4 共源高频密勒计算、题 6.5.2 共基高频响应）](../../assets/analog/guide/g06-02-freq-ex.png)
  <figcaption>图 6-9 辅导书原图：共射低频响应电路（左上，题 6.3.1）、共源高频密勒模型（右上，题 6.4.4）与共基极高频小信号模型（下，题 6.5.2）</figcaption>
</figure>

??? example "题 6.2.3 & 6.2.4：含电阻分压的一阶单时间常数 RC 低通网络精确分析"
    **题目**：单时间常数 RC 电路中 $R_1 = 1\,\text{k}\Omega$ 串联在输入端，输出端并联 $R_2 = 10\,\text{k}\Omega$ 与 $C = 3\,\text{nF}$。判断滤波类型，求最大增益 $A_{vm}$ 与转折频率 $f_H$。

    **解答**：

    - 当 $f\to\infty$ 时 $C$ 短路、$v_o=0$；$f=0$ 时 $C$ 开路、$v_o = \dfrac{R_2}{R_1+R_2}v_i$，故为**低通电路**；
    - 戴维宁等效看电容两端电阻：$R_{eq} = R_1 \parallel R_2 = 1\parallel 10 = \dfrac{10}{11}\,\text{k}\Omega$，传递函数：

        $$
        \dot{A}_v = \frac{R_2}{R_1 + R_2}\cdot\frac{1}{1 + \mathrm{j}\dfrac{f}{f_H}}, \qquad A_{vm} = \frac{10}{11} \approx \mathbf{0.909}
        $$

    - 转折频率 **$f_H = \dfrac{1}{2\pi(R_1\parallel R_2)C} = \dfrac{1}{2\pi\times (10/11)\times 10^3\times 3\times 10^{-9}} \approx \mathbf{58.39\,\text{kHz}}$**（切忌漏掉并联 $R_2$ 而误算为 $1/(2\pi R_1 C)$！）。

??? example "题 6.3.1：固定偏置共射放大电路的低频下限频率 $f_L$ 完整计算"
    **题目**：如图 6-9（左上，图题 6.3.1），$V_{CC}=3\,\text{V},\; R_{si}=0.1\,\text{k}\Omega,\; R_b=153\,\text{k}\Omega,\; R_c=1\,\text{k}\Omega,\; R_L=5\,\text{k}\Omega,\; C_{b1}=1\,\mu\text{F},\; C_{b2}=1.5\,\mu\text{F}$，BJT $\beta=100,\; V_{BEQ}=0.7\,\text{V}$。求中频源增益 $A_{vsm}$ 与下限频率 $f_L$。

    **解答**：

    1. **静态与中频**：$I_{CQ} = 100\times \dfrac{3 - 0.7}{153} = 1.5\,\text{mA}$，$r_{be} = 200 + 101\times \dfrac{26}{1.5} \approx 1.95\,\text{k}\Omega$；$R_i = R_b\parallel r_{be} \approx 1.93\,\text{k}\Omega$，$R_L' = 1\parallel 5 = 0.833\,\text{k}\Omega$，故 $A_{vsm} = \dfrac{R_i}{R_{si}+R_i}\cdot\left(-\dfrac{\beta R_L'}{r_{be}}\right) \approx \mathbf{-40.6}$；
    2. **短路时间常数法求两个低频极点**：
        - 输入耦合电容 $C_{b1}$：$R_{eq1} = R_{si} + (R_b\parallel r_{be}) = 0.1 + 1.93 = 2.03\,\text{k}\Omega \implies f_{L1} = \dfrac{1}{2\pi\times 2.03\times 10^3\times 1\times 10^{-6}} \approx \mathbf{78.4\,\text{Hz}}$；
        - 输出耦合电容 $C_{b2}$：$R_{eq2} = R_c + R_L = 1 + 5 = 6\,\text{k}\Omega \implies f_{L2} = \dfrac{1}{2\pi\times 6\times 10^3\times 1.5\times 10^{-6}} \approx \mathbf{17.7\,\text{Hz}}$；
    3. 因 $f_{L1} > 4 f_{L2}$，由 $f_{L1}$ 主导，合成下限频率 **$f_L \approx \sqrt{f_{L1}^2 + f_{L2}^2} = \sqrt{78.4^2 + 17.7^2} \approx \mathbf{80.4\,\text{Hz}}$**。

??? example "题 6.4.4：MOSFET 共源极放大电路高频密勒电容与 $f_H$ 估算"
    **题目**：如图 6-9（右上，图题 6.4.4），$R_{si}=1\,\text{k}\Omega,\; R_{g1}=15\,\text{k}\Omega,\; R_{g2}=10\,\text{k}\Omega,\; R_d=4\,\text{k}\Omega$，$g_m=0.8\,\text{mS},\; \lambda=0,\; C_{gs}=1\,\text{pF},\; C_{gd}=0.5\,\text{pF}$。估算中频源增益 $A_{vsm}$ 与上限频率 $f_H$。

    **解答**：

    1. 栅极输入等效电阻（将信号源向栅极做戴维宁等效，如图解 6.4.4）：

        $$
        R_{si}' = R_{si} \parallel R_{g1} \parallel R_{g2} = 1 \parallel 15 \parallel 10 \approx \mathbf{0.857\,\text{k}\Omega}
        $$

    2. 密勒等效总输入电容（核心公式 $C = C_{gs} + (1 + g_m R_d)C_{gd}$）：

        $$
        C = 1 + (1 + 0.8\times 4)\times 0.5 = 1 + 4.2\times 0.5 = \mathbf{3.1\,\text{pF}}
        $$

    3. 上限截止频率与中频源增益：

        $$
        f_H = \frac{1}{2\pi R_{si}' C} = \frac{1}{2\pi\times 0.857\times 10^3\times 3.1\times 10^{-12}} \approx \mathbf{59.94\,\text{MHz}}
        $$

        $$
        A_{vsm} = -g_m R_d \cdot \frac{R_{g1}\parallel R_{g2}}{R_{si} + (R_{g1}\parallel R_{g2})} = -0.8\times 4 \times \frac{6}{1 + 6} \approx \mathbf{-2.74}
        $$

??? example "题 6.5.2：共基极（CB）高频响应双极点 $f_{H1}, f_{H2}$ 完整求解（体现 CB 宽带优势）"
    **题目**：如图 6-9（下，图题 6.5.2），共基极交流通路参数 $R_{si}=1\,\text{k}\Omega,\; R_c=2\,\text{k}\Omega,\; R_L=2.5\,\text{k}\Omega$，BJT $\beta_0=80,\; r_{bb'}=50\,\Omega,\; r_e=26\,\Omega,\; f_T=300\,\text{MHz},\; C_{b'c}=4\,\text{pF}$。求上限截止频率 $f_H$。

    **解答**：

    1. 由特征频率 $f_T$ 反推 $C_{b'e}$：$C_{b'e} \approx \dfrac{g_m}{2\pi f_T} \approx \dfrac{1}{2\pi r_e f_T} = \dfrac{1}{2\pi\times 26\times 300\times 10^6} \approx \mathbf{20.41\,\text{pF}}$；
    2. 交流负载 $R_L' = R_c \parallel R_L = 2\parallel 2.5 \approx 1.11\,\text{k}\Omega$；
    3. 分别计算输入回路与输出回路转折频率（因共基极无密勒电容倍增！）：

        $$
        f_{H1} = \frac{1}{2\pi(R_{si}\parallel r_e)C_{b'e}} = \frac{1}{2\pi\times (1000\parallel 26)\times 20.41\times 10^{-12}} \approx \mathbf{307.87\,\text{MHz}}
        $$

        $$
        f_{H2} = \frac{1}{2\pi R_L' C_{b'c}} = \frac{1}{2\pi\times 1.11\times 10^3\times 4\times 10^{-12}} \approx \mathbf{35.86\,\text{MHz}}
        $$

    4. 因 $f_{H1} \gg f_{H2}$，总上限频率由输出极点主导，**$f_H \approx f_{H2} = \mathbf{35.86\,\text{MHz}}$**（远高于同参数共射极放大器的数 MHz 带宽！）。

??? example "题 6.4.7 洞察：增大负载 $R_L$ 对增益、带宽及增益带宽积 $GBW$ 的影响"
    **题目**：单级共射电路将交流负载 $R_L$ 增大 10 倍后，中频源增益 $|A_{vsm}|$ 从 $109.1$ 增至 $154.54$（增长 $1.42$ 倍），但密勒电容从 $586.8\,\text{pF}$ 增至 $788.4\,\text{pF}$，导致 $f_H$ 从 $2.01\,\text{MHz}$ 降至 $1.49\,\text{MHz}$（降至 $0.74$ 倍）。

    **核心结论**：增大负载电阻 $R_L$ 会同步放大密勒电容 $(1+g_m R_L')C_{b'c}$，呈现出经典的 **“增益提高、带宽收窄，但增益带宽积 $|A_{vsm}|\cdot f_H \approx 220\,\text{MHz}$ 基本守恒”** 规律！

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
