# 第5章 双极结型三极管（BJT）及其放大电路

!!! abstract "本章定位与核心脉络"
    双极结型三极管（BJT）是电流控制型（或 $v_{BE}$ 指数控制 $i_C$）有源器件，具有跨导 $g_m$ 高、驱动能力强等显著优势。本章遵循“**器件物理与模型 $\rightarrow$ 直流静态工作点（Q 点）与图解失真分析 $\rightarrow$ 混合 $\pi$ 小信号微变等效 $\rightarrow$ 三大基本组态（CE/CC/CB）$\rightarrow$ 与 FET 的系统对标 $\rightarrow$ 组合多级电路与光电器件**”的主线，为后续第 6 章频率响应、第 7 章模拟集成电路与第 8 章反馈放大电路奠定分析基础。

---

## 5.1 双极结型三极管（BJT）

### 5.1.1 结构特征与放大条件

BJT 由两个背靠背的 PN 结（发射结、集电结）构成，按掺杂类型分为 **NPN 型**与 **PNP 型**。要实现电流放大，器件制造和外部偏置必须同时满足以下条件：

- **内部工艺条件**：发射区**高掺杂**（提供大量多子注入）；基区**极薄且低掺杂**（极大降低少子在基区的复合比例）；集电区**面积大且低掺杂**（便于收集载流子并承受较高反向电压）。因此发射极与集电极不可互换使用。
- **外部偏置条件（放大区）**：**发射结正偏**（硅管 NPN 约 $V_{BE} \approx 0.7\text{ V}$）、**集电结反偏**（$V_{CB} > 0$，即 $V_{CE} > V_{BE}$）。

### 5.1.2 载流子传输与电流分配关系

以 NPN 管放大区为例：发射区自由电子注入基区形成 $I_{EN}$，极小部分在基区复合形成 $I_{BN}$，绝大多数扩散至集电结边缘被反偏电场扫入集电区形成 $I_{CN}$，另有集电结反向饱和电流 $I_{CBO}$。各极电流严格满足基尔霍夫定律与分配关系：

$$
I_E = I_B + I_C
$$

$$
I_C = \bar{\alpha} I_E + I_{CBO} = \bar{\beta} I_B + (1 + \bar{\beta}) I_{CBO} = \bar{\beta} I_B + I_{CEO}
$$

其中直流电流放大系数 $\bar{\beta} = \dfrac{\bar{\alpha}}{1 - \bar{\alpha}}$，穿透电流 $I_{CEO} = (1 + \bar{\beta}) I_{CBO}$。在交流小信号条件下定义交流电流放大系数 $\beta = \left.\dfrac{\Delta i_C}{\Delta i_B}\right|_{v_{CE}=\text{常数}}$；通常工程上不严格区分 $\bar{\beta}$ 与 $\beta$，且在忽略 $I_{CEO}$ 时有 $i_C \approx \beta i_B$、$i_E = (1+\beta) i_B$。

### 5.1.3 输入输出特性曲线与工作区划分

<figure class="ed-figure" markdown="span">
  ![图 5-1 BJT 共射输入特性曲线与输出特性曲线（截止/放大/饱和三区）](../../assets/analog/a05-bjt-iv.svg)
  <figcaption>图 5-1 BJT 共射输入特性曲线与输出特性曲线（截止/放大/饱和三区）</figcaption>
</figure>

1. **输入特性曲线** $i_B = f(v_{BE})\big|_{v_{CE}=\text{常数}}$：形状与二极管正向伏安特性类似，存在死区电压（硅管约 $0.5\text{ V}$）与导通压降（硅管约 $0.6\text{--}0.7\text{ V}$）。当 $v_{CE}$ 从 $0\text{ V}$ 增至 $1\text{ V}$ 以上时，集电结反偏增强导致基区有效宽度变窄（基区宽度调制效应），曲线略微右移；$v_{CE} \ge 1\text{ V}$ 后曲线基本重合。
2. **输出特性曲线** $i_C = f(v_{CE})\big|_{i_B=\text{常数}}$：划分为三个典型工作区域：

| 工作区 | 发射结偏置 | 集电结偏置 | 电压电流特征（硅 NPN） | 典型应用 |
| :--- | :--- | :--- | :--- | :--- |
| **截止区** | 反偏或零偏 | 反偏 | $v_{BE} < 0.5\text{ V}$，$i_B \approx 0$，$i_C \approx I_{CEO} \approx 0$ | 电子开关“断开” |
| **放大区** | 正偏 | 反偏 | $v_{BE} \approx 0.7\text{ V}$，$v_{CE} \ge 1\text{ V}$，$i_C = \beta i_B$ | 线性信号放大 |
| **饱和区** | 正偏 | 正偏 | $v_{BE} \approx 0.7\text{ V}$，$v_{CE} \le V_{CES} \approx 0.2\text{--}0.3\text{ V}$，$i_C < \beta i_B$ | 电子开关“闭合” |

> **厄利效应（Early Effect）**：放大区内，随着 $v_{CE}$ 增大，集电结耗尽层变宽、基区有效宽度减小，引起 $i_C$ 略微上升（输出曲线略向上倾斜）。将各条放大区直线反向延长，近似交于负横轴一点 $-V_A$（$V_A$ 为厄利电压，通常 $50\text{--}200\text{ V}$）：
>
> $$
> i_C = I_S e^{v_{BE}/V_T} \left(1 + \frac{v_{CE}}{V_A}\right)
> $$

### 5.1.4 主要参数与温度影响

- **放大与模型参数**：$\beta$（典型 $20\text{--}300$）、$\alpha = \dfrac{\beta}{1+\beta}$（接近 $1$）、厄利电压 $V_A$、特征频率 $f_T$。
- **漏电流参数**：$I_{CBO}$ 与 $I_{CEO}=(1+\bar{\beta})I_{CBO}$（硅管极小，但对温度极敏感）。
- **极限参数（安全工作区边界）**：最大集电极电流 $I_{CM}$（超过后 $\beta$ 明显下降）、最大集电极耗散功率 $P_{CM} = i_C v_{CE}$（双曲线边界）、基极开路时集-射反向击穿电压 $V_{(BR)CEO}$。
- **温度敏感性规律**（温度每升高 $1\ ^\circ\text{C}$）：
  - $v_{BE}$ 减小约 $2\text{--}2.5\text{ mV}$（负温度系数）；
  - $\beta$ 增大约 $0.5\%\text{--}1\%$；
  - $I_{CBO}$ 每升高 $10\ ^\circ\text{C}$ 约翻倍。三者叠加均促使 $I_C$ 增大，引发热失控风险，故必须引入直流负反馈稳定 $Q$ 点。

---

## 5.2 BJT 放大电路

### 5.2.1 基本共射极（CE）放大电路与直交流通路

<figure class="ed-figure" markdown="span">
  ![图 5-2 基本固定偏置共射极放大电路与共源-共基（CS-CB BiCMOS Cascode）电路](../../assets/analog/a05-bjt-basic-ce-cascode.svg)
  <figcaption>图 5-2 基本固定偏置共射极放大电路与共源-共基（CS-CB BiCMOS Cascode）电路</figcaption>
</figure>

基本共射电路由电源 $V_{CC}$、基极偏置电阻 $R_b$、集电极电阻 $R_c$ 及耦合电容 $C_1, C_2$ 组成。采用**先静态、后动态**的叠加分析原则：

- **直流通路**（电容开路、交流信号源置零）：估算静态工作点 $Q(I_{BQ}, I_{CQ}, V_{CEQ})$：

$$
I_{BQ} = \frac{V_{CC} - V_{BEQ}}{R_b}, \quad I_{CQ} = \beta I_{BQ}, \quad V_{CEQ} = V_{CC} - I_{CQ} R_c
$$

- **交流通路**（大电容短路、直流电源 $V_{CC}$ 交流接地）：输出端有效交流负载为 $R_L' = R_c \parallel R_L$。

### 5.2.2 图解分析法与非线性失真

<figure class="ed-figure" markdown="span">
  ![图 5-3 BJT 共射放大电路静态工作点 Q 位置与截止/饱和失真图解](../../assets/analog/a05-bjt-distortion.svg)
  <figcaption>图 5-3 BJT 共射放大电路静态工作点 Q 位置与截止/饱和失真图解</figcaption>
</figure>

在输出特性曲线上同时作出两条负载线，可直观判断 $Q$ 点合理性与最大动态范围：

1. **直流负载线**：方程 $v_{CE} = V_{CC} - i_C R_c$，过 $(V_{CC}, 0)$ 与 $(0, V_{CC}/R_c)$，与对应 $i_B = I_{BQ}$ 曲线的交点即为静态工作点 $Q$。
2. **交流负载线**：必过 $Q$ 点，斜率为 $-1/R_L'$（因 $R_L' = R_c \parallel R_L < R_c$，故比直流负载线更陡），方程为 $v_{ce} = -i_c R_L'$。
3. **两类非线性失真与消除措施**（以 NPN 共射电路输出电压 $v_o$ 观察）：

| 失真类型 | $Q$ 点位置 | 物理成因 | 输出电压 $v_o$ 波形特征 | 消除措施 |
| :--- | :--- | :--- | :--- | :--- |
| **截止失真** | 偏低（靠截止区） | 信号负半周使 $v_{BE}$ 进入死区，$i_B, i_C$ 底部削平 | **顶部削平**（CE 反相放大） | 减小 $R_b$ 以增大 $I_{BQ}$ |
| **饱和失真** | 偏高（靠饱和区） | 信号正半周使 $v_{CE} \le V_{CES}$，$i_C$ 顶部削平 | **底部削平**（CE 反相放大） | 增大 $R_b$、减小 $R_c$ 或换用较小 $\beta$ 的管子 |

4. **最大不失真输出电压峰值** $V_{om}$：由 $Q$ 点到饱和区与截止区的较短距离决定：

$$
V_{om} = \min\left(V_{CEQ} - V_{CES},\; I_{CQ} R_L'\right)
$$

当交流负载线上 $Q$ 点居中，即 $V_{CEQ} - V_{CES} = I_{CQ} R_L'$ 时，动态范围最大。

### 5.2.3 小信号模型分析法（混合 $\pi$ 模型）

在低频小信号条件下，BJT 可线性化为**混合 $\pi$ 模型**（低频时忽略结电容，简化为 $r_{be}$ 与受控源 $\beta i_b$ 或 $g_m v_{b'e}$，并可并联输出电阻 $r_{ce}$）：

- **输入电阻 $r_{be}$**：由基区体电阻 $r_{bb'}$（典型 $50\text{--}300\ \Omega$）与发射结动态电阻 $r_{b'e} = (1+\beta)\dfrac{V_T}{I_{EQ}}$ 串联而成（室温 $300\text{ K}$ 时热电压 $V_T = \dfrac{kT}{q} \approx 26\text{ mV}$）：

$$
r_{be} = r_{bb'} + (1 + \beta) \frac{V_T}{I_{EQ}} \approx r_{bb'} + \beta \frac{V_T}{I_{CQ}}
$$

- **跨导 $g_m$** 与 **输出电阻 $r_{ce}$**：

$$
g_m = \left.\frac{\partial i_C}{\partial v_{BE}}\right|_Q = \frac{I_{CQ}}{V_T} \approx \frac{\beta}{r_{b'e}}, \qquad r_{ce} = \left.\frac{\partial v_{CE}}{\partial i_C}\right|_Q \approx \frac{V_A}{I_{CQ}}
$$

> 当电路仅需估算且 $r_{bb'} \ll r_{b'e}$ 时，常简化 $g_m r_{be} \approx \beta$；当 $r_{ce} \gg R_c$ 时可忽略 $r_{ce}$。

对基本共射放大电路（忽略 $r_{ce}$），其交流动态指标为：

$$
A_v = \frac{v_o}{v_i} = -\frac{\beta R_L'}{r_{be}} \approx -g_m R_L', \qquad R_i = R_b \parallel r_{be}, \qquad R_o = R_c \parallel r_{ce} \approx R_c
$$

若考虑信号源内阻 $R_s$，源电压增益为 $A_{vs} = \dfrac{R_i}{R_s + R_i} A_v$。

### 5.2.4 分压式射极稳定偏置共射极放大电路

<figure class="ed-figure" markdown="span">
  ![图 5-4 分压式射极稳定偏置共射放大电路与 BJT 低频混合 π 小信号模型](../../assets/analog/a05-bjt-ce-model.svg)
  <figcaption>图 5-4 分压式射极稳定偏置共射放大电路与 BJT 低频混合 π 小信号模型</figcaption>
</figure>

采用 $R_{b1}, R_{b2}$ 分压提供基极电位 $V_{BQ}$，并在发射极串入 $R_e$（可并联射极旁路电容 $C_e$）。

1. **稳 Q 物理机制**（直流电流串联负反馈）：

$$
T \uparrow \;\Rightarrow\; I_C \uparrow \;\Rightarrow\; V_E = I_E R_e \uparrow \;\xrightarrow{V_B \approx \text{恒定}}\; V_{BE} = V_B - V_E \downarrow \;\Rightarrow\; I_B \downarrow \;\Rightarrow\; I_C \downarrow
$$

当满足工程设计条件 $I_1 \gg I_{BQ}$（通常 $I_1 \approx (5\text{--}10)I_{BQ}$）且 $V_{BQ} \gg V_{BEQ}$（通常 $V_{BQ} \approx 2\text{--}5\text{ V}$）时，可用戴维南等效快速估算 $Q$ 点：

$$
V_{BQ} \approx \frac{R_{b2}}{R_{b1} + R_{b2}} V_{CC}, \qquad I_{CQ} \approx I_{EQ} = \frac{V_{BQ} - V_{BEQ}}{R_e}, \qquad V_{CEQ} \approx V_{CC} - I_{CQ}(R_c + R_e)
$$

若条件 $I_1 \gg I_{BQ}$ 不充分，应精确使用基极戴维南等效 $V_{BB} = \dfrac{R_{b2}}{R_{b1}+R_{b2}}V_{CC}$、$R_b = R_{b1} \parallel R_{b2}$，得 $I_{BQ} = \dfrac{V_{BB} - V_{BEQ}}{R_b + (1+\beta)R_e}$。

2. **有无射极旁路电容 $C_e$ 的动态指标对比**（令 $R_b = R_{b1} \parallel R_{b2}$，$R_L' = R_c \parallel R_L$）：
   - **有 $C_e$（$R_e$ 被交流短路）**：$A_v = -\dfrac{\beta R_L'}{r_{be}}$，$R_i = R_b \parallel r_{be}$，$R_o \approx R_c$（兼顾静态稳定与高增益）。
   - **无 $C_e$（保留射极交流负反馈电阻 $R_e$）**：

$$
A_v = -\frac{\beta R_L'}{r_{be} + (1 + \beta) R_e} \approx -\frac{R_L'}{R_e}, \qquad R_i = R_b \parallel \big[r_{be} + (1 + \beta) R_e\big], \qquad R_o \approx R_c
$$

可见去掉 $C_e$ 会使 $\lvert A_v \rvert$ 下降，但大幅提高输入电阻 $R_i$、稳定增益并展宽频带、减小非线性失真。

### 5.2.5 共集电极（CC）与共基极（CB）放大电路及三组态对比

<figure class="ed-figure" markdown="span">
  ![图 5-5 共集电极（射极跟随器）、共基极及达林顿复合管（CC-CC）放大电路](../../assets/analog/a05-bjt-cc-cb-darlington.svg)
  <figcaption>图 5-5 共集电极（射极跟随器）、共基极及达林顿复合管（CC-CC）放大电路</figcaption>
</figure>

- **共集电极放大电路（射极跟随器）**：信号从基极输入、发射极输出（集电极交流接地）。令 $R_L' = R_e \parallel R_L$：

$$
A_v = \frac{(1 + \beta) R_L'}{r_{be} + (1 + \beta) R_L'} \approx 1\;\;(\text{同相，略小于 }1)
$$

$$
R_i = R_b \parallel \big[r_{be} + (1 + \beta) R_L'\big], \qquad R_o = R_e \parallel \frac{r_{be} + R_s'}{1 + \beta} \quad (R_s' = R_s \parallel R_b)
$$

  射极跟随器具有**高输入电阻、低输出电阻、电压跟随、电流放大**特点，常作多级放大器的输入级、输出级或级间缓冲隔离级。

- **共基极放大电路（CB）**：信号从发射极输入、集电极输出（基极经电容交流接地）。令 $R_L' = R_c \parallel R_L$：

$$
A_v = \frac{\beta R_L'}{r_{be}} \approx g_m R_L'\;\;(\text{同相}), \qquad R_i = R_e \parallel \frac{r_{be}}{1 + \beta} \approx R_e \parallel \frac{1}{g_m}, \qquad R_o \approx R_c
$$

  共基极具有**低输入电阻、高输出电阻、同相电压放大、电流增益 $\alpha \approx 1$、高频响应极佳（无密勒倍增效应）**特点，常用于高频放大器与共源-共基（Cascode）结构。

#### BJT 三种基本放大组态核心性能对比表

| 性能指标 | 共射极（CE，有 $C_e$） | 共集电极（CC，射极跟随器） | 共基极（CB） |
| :--- | :--- | :--- | :--- |
| **电压增益 $A_v$** | $-\dfrac{\beta R_L'}{r_{be}}$（大，**反相**） | $\dfrac{(1+\beta)R_L'}{r_{be}+(1+\beta)R_L'} \approx 1$（**同相**） | $+\dfrac{\beta R_L'}{r_{be}}$（大，**同相**） |
| **电流增益 $A_i$** | 大（约 $\beta$） | 大（约 $1+\beta$） | 略小于 $1$（约 $\alpha$） |
| **输入电阻 $R_i$** | 中等（$R_b \parallel r_{be}$，约 $\text{k}\Omega$ 级） | **高**（含 $(1+\beta)R_L'$，可达数十 $\text{k}\Omega$） | **很低**（约 $\dfrac{r_{be}}{1+\beta}$，几十 $\Omega$） |
| **输出电阻 $R_o$** | 较高（约 $R_c$） | **很低**（含 $\dfrac{r_{be}+R_s'}{1+\beta}$，几十 $\Omega$） | 很高（约 $R_c$） |
| **频带宽度** | 较窄（受 $C_{b'c}$ 密勒效应限制） | 较宽 | **最宽**（几乎无密勒效应） |
| **典型应用** | 中间电压放大级 | 输入缓冲级、输出功率/驱动级 | 高频/宽带放大级、Cascode 上管 |

---

## 5.3 FET 和 BJT 及其基本放大电路性能比较

BJT 与 MOSFET（FET）分别代表双极与单极器件，在集成电路与分立电路中呈高度互补关系：

| 对比维度 | BJT（双极结型三极管） | MOSFET（金属-氧化物-半导体场效应管） |
| :--- | :--- | :--- |
| **导电载流子** | 电子与空穴（双极型，存在少子存储效应） | 仅多数载流子（单极型，无少子存储） |
| **控制物理量** | 电流控制 $i_C = \beta i_B$（本质为 $v_{BE}$ 指数控制） | 电压控制 $i_D = K_n(v_{GS} - V_{TN})^2$（平方律） |
| **栅/基极直流电流** | 需基极电流 $I_B \ne 0$ | $I_G \approx 0$（几乎不索取信号源电流） |
| **低频输入电阻** | $r_{be}$ 仅数百 $\Omega$ 至数 $\text{k}\Omega$ | $R_i$ 极高（仅受偏置电阻 $R_g$ 限制，可达 $\text{M}\Omega\text{--G}\Omega$） |
| **相同偏置电流下跨导 $g_m$** | **大**：$g_m = \dfrac{I_{CQ}}{V_T}$（$1\text{ mA}$ 时约 $38.5\text{ mS}$） | **较小**：$g_m = \dfrac{2I_{DQ}}{V_{GSQ}-V_{TN}}$（同样 $1\text{ mA}$ 下约 $1\text{--}5\text{ mS}$） |
| **热稳定性与失控风险** | 易发生正反馈热失控（$V_{BE}$ 负温漂、$\beta$ 正温漂） | 大电流区具负温度系数，不易热击穿，易于并联 |
| **噪声与线性度** | 低频闪烁（$1/f$）噪声较低，大信号呈指数非线性 | 热噪声与 $1/f$ 噪声较高，平方律谐波成分更简单 |
| **制造工艺与集成度** | 面积较大、功耗偏高，常用于高速模拟/精密前端 | 工艺简单、尺寸极小、静态功耗极低，VLSI 绝对主力 |
| **基本放大组态对应** | 共射（CE）/ 共集（CC）/ 共基（CB） | 共源（CS）/ 共漏（CD）/ 共栅（CG） |

> **组态公式统一视角**：将 BJT 模型中的 $r_{be} \to \infty$、$g_m$ 替换为 MOSFET 跨导、$r_{ce}$ 替换为 $r_{ds}$，则 CE/CC/CB 的全部小信号电压增益与输出电阻公式可直接退化为 CS/CD/CG 公式。

---

## 5.4 多级放大电路

单级放大电路难以同时满足高输入电阻、大电压增益、宽频带与强带载能力，实际电路通常通过**阻容耦合**（各级 Q 点独立，但低频受限且难集成）、**直接耦合**（可放大直流与缓变信号、利于集成，但存在零点漂移与各级 Q 点互相牵制）或**变压器耦合**构成多级放大电路。

多级放大电路总电压增益为各级在考虑后级输入电阻作为本级负载后的乘积：

$$
A_v = \prod_{k=1}^{n} A_{vk}, \qquad R_i = R_{i1}, \qquad R_o = R_{on}
$$

### 5.4.1 共源-共基（CS-CB，BiCMOS Cascode）组合放大电路

下管采用 MOSFET 共源极（CS）作为输入级，上管采用 BJT 共基极（CB）作为输出级，利用各自优势互补：

- **高输入电阻**：由 MOSFET 栅极决定，$R_i$ 极高；
- **大增益与高输出电阻**：CS 级产生信号电流 $i_d = g_{m1} v_i$ 几乎无损注入 CB 管发射极，$A_v \approx -g_{m1} R_L'$；
- **极宽的上限频率 $f_H$**：CS 级漏极负载为 CB 管极低的输入电阻 $r_{ie2} \approx \dfrac{1}{g_{m2}}$，故第一级电压增益 $\lvert A_{v1} \rvert = \dfrac{g_{m1}}{g_{m2}}$ 很小，彻底抑制了下管 $C_{gd}$ 的密勒倍增效应。

### 5.4.2 共集-共集（CC-CC，达林顿复合管）

将两只 BJT（可为 NPN+NPN、PNP+PNP 或异型复合）的集电极相连、前级发射极直接接后级基极，组成**达林顿管（Darlington Pair）**：

- **等效电流放大系数**：$\beta \approx \beta_1 \beta_2$（精确为 $\beta_1 + \beta_2 + \beta_1 \beta_2$）；
- **等效输入电阻**：$r_{be} = r_{be1} + (1 + \beta_1) r_{be2}$（大幅提高，可达数百 $\text{k}\Omega$）；
- **等效导通压降**：$V_{BE} = V_{BE1} + V_{BE2} \approx 1.4\text{ V}$（同型两只硅管）；
- **管型判定原则**：**以输入管（前级管）的类型为准**（如前 NPN 后 PNP 复合管整体等效为 NPN 管，但 $V_{BE}$ 仅约 $0.7\text{ V}$）；
- **缺点与改进**：前级穿透电流会被后级放大，且 $I_{C1} = I_{B2}$ 很小导致前级 $\beta_1$ 偏低、关断速度变慢；工程中常在后级 b-e 间并联泄放电阻 $R$ 以分流漏电流并提升前级偏置电流。

---

## 5.5 光电三极管

光电三极管（光敏三极管）是兼具光电转换与内部电流放大功能的光电器件：

- **结构与原理**：一般不引出基极（或基极悬空/经大电阻接地），集电结面积大并设有透光窗口。当入射光照在集电结上时，产生的光生电流 $I_\lambda$ 充当基极电流，经三极管内部放大后输出集电极光电流：

$$
I_C = (1 + \bar{\beta})(I_{CBO} + I_\lambda) \approx \bar{\beta} I_\lambda
$$

- **特性对比**：灵敏度比光电二极管高 $2\text{--}3$ 个数量级，但暗电流较大、结电容较大导致高频响应较慢、线性度略差。
- **典型应用**：与发光二极管（LED）封装构成**光电耦合器（光耦）**，实现高低压/强弱电之间的电气隔离与信号传输。

---

## 典型解题思路与分析步骤

1. **静态分析（求 Q 点与验工作区）**：
   - 画直流通路（电容全开路、交流源置零），先假设 BJT 工作在放大区（硅管 $V_{BEQ} = 0.7\text{ V}$），求出 $I_{BQ}$、$I_{CQ} = \beta I_{BQ}$、$V_{CEQ}$。
   - **必验放大区条件**：检查 $I_{BQ} > 0$ 且 $V_{CEQ} > V_{BEQ}$（至少 $V_{CEQ} > V_{CES} \approx 0.3\text{ V}$）。若算得 $V_{CEQ} \le V_{CES}$，说明管子实际进入饱和区，此时 $I_{CQ} = \dfrac{V_{CC} - V_{CES}}{R_c}$（不再满足 $I_C = \beta I_B$）。
2. **动态分析（微变等效电路法）**：
   - 画交流通路（大电容与直流电压源均短路接地）$\rightarrow$ 计算模型参数 $r_{be} = r_{bb'} + (1+\beta)\dfrac{26\text{ mV}}{I_{EQ}}$（或 $g_m = \dfrac{I_{CQ}}{26\text{ mV}}$）$\rightarrow$ 画出完整小信号等效电路。
   - **求 $A_v$**：写出 $v_o$ 与 $v_i$ 关于 $i_b$（或 $v_{b'e}$）的表达式并作比，特别注意 $R_L' = R_c \parallel R_L$ 以及有无旁路电容 $C_e$。
   - **求 $R_i$**：从输入端看入，注意射极电阻折合到基极要乘以 $(1+\beta)$。
   - **求 $R_o$**：令独立输入源置零（$v_s = 0$，保留 $R_s$），在输出端外加测试电源 $v_t$ 求 $v_t/i_t$（**切忌忽略基极侧 $R_s'$ 经发射极折合回来的项**）。
3. **动态范围与失真分析**：
   - 根据 $Q$ 点和 $R_L'$ 计算 $V_{om} = \min(V_{CEQ} - V_{CES},\; I_{CQ}R_L')$；由输出端削顶/削底结合组态是否反相（CE 反相、CC/CB 同相）准确反推截止或饱和失真。

!!! warning "高频易错点"
    1. **误把 $R_c$ 当作交流负载**：计算电压增益 $A_v$ 和交流负载线斜率时，输出端必须使用并联后的 $R_L' = R_c \parallel R_L$，而非单独的 $R_c$；但计算输出电阻 $R_o$ 时**不包含负载 $R_L$**。
    2. **求射极跟随器 $R_o$ 时忘含信号源内阻 $R_s$**：CC 组态的输出电阻 $R_o = R_e \parallel \dfrac{r_{be} + (R_s \parallel R_b)}{1+\beta}$ 与前级内阻 $R_s$ 强相关；同理 $R_i$ 与负载 $R_L$ 强相关，不可遗漏。
    3. **截止失真与饱和失真的削波方向记反**：CE 电路反相放大，故**输出波形顶部削平是截止失真、底部削平是饱和失真**；而在 CC（射极跟随器）或 PNP 管共射电路中削波方向需按电流方向重新判断，切勿死记口诀。
    4. **混淆 $r_{be}$ 计算中的 $I_{EQ}$ 单位与近似条件**：公式 $r_{be} = r_{bb'} + (1+\beta)\dfrac{26\text{ mV}}{I_{EQ}}$ 中若分子取 $26$，分母 $I_{EQ}$ 必须用 **$\text{mA}$**，结果单位为 **$\Omega$**；当题目未给 $r_{bb'}$ 时一般按标准取值 $200\ \Omega$ 或 $300\ \Omega$（康华光第 7 版常用 $200\ \Omega$，应以题干为准）。
    5. **忽略有源负载/射极电阻对 $r_{ce}$ 的影响**：若电路集电极采用恒流源负载（$R_c \to \infty$）或带较大 $R_e$ 讨论精确输出电阻时，不可再忽略 $r_{ce} \approx V_A / I_{CQ}$。

---

## 本章核心公式速查

| 类别 | 公式 | 适用条件 / 说明 |
| :--- | :--- | :--- |
| **电流分配** | $I_E = I_B + I_C,\quad I_C = \bar{\beta}I_B + (1+\bar{\beta})I_{CBO}$ | BJT 放大区；$\bar{\beta} = \dfrac{\bar{\alpha}}{1-\bar{\alpha}}$ |
| **小信号参数** | $r_{be} = r_{bb'} + (1+\beta)\dfrac{V_T}{I_{EQ}},\quad g_m = \dfrac{I_{CQ}}{V_T},\quad r_{ce} \approx \dfrac{V_A}{I_{CQ}}$ | 室温 $V_T \approx 26\text{ mV}$；$g_m r_{b'e} = \beta$ |
| **最大不失真幅度** | $V_{om} = \min\left(V_{CEQ}-V_{CES},\; I_{CQ}R_L'\right)$ | $R_L' = R_c \parallel R_L$，输出电压峰值 |
| **CE（有 $C_e$）** | $A_v = -\dfrac{\beta R_L'}{r_{be}},\quad R_i = R_b \parallel r_{be},\quad R_o \approx R_c$ | 忽略 $r_{ce}$；$R_b = R_{b1} \parallel R_{b2}$ |
| **CE（无 $C_e$）** | $A_v = -\dfrac{\beta R_L'}{r_{be}+(1+\beta)R_e},\quad R_i = R_b \parallel \big[r_{be}+(1+\beta)R_e\big]$ | 保留射极电阻 $R_e$ 交流负反馈 |
| **CC（射随器）** | $A_v = \dfrac{(1+\beta)R_L'}{r_{be}+(1+\beta)R_L'},\quad R_o = R_e \parallel \dfrac{r_{be}+(R_s \parallel R_b)}{1+\beta}$ | $R_L' = R_e \parallel R_L$；$R_i = R_b \parallel \big[r_{be}+(1+\beta)R_L'\big]$ |
| **CB（共基极）** | $A_v = +\dfrac{\beta R_L'}{r_{be}},\quad R_i = R_e \parallel \dfrac{r_{be}}{1+\beta},\quad R_o \approx R_c$ | 同相电压放大，极低输入电阻 |
| **达林顿复合管** | $\beta \approx \beta_1\beta_2,\quad r_{be} = r_{be1} + (1+\beta_1)r_{be2}$ | CC-CC 组合；同型双硅管 $V_{BE} \approx 1.4\text{ V}$ |
