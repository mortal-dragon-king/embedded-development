# 第 4 章 场效应三极管及其放大电路

!!! info "本章学习目标（严格对齐康华光第 7 版 & WUT 模电课件）"
    1. 彻底掌握 **N/P 沟道增强型、耗尽型 MOSFET 及 JFET** 的物理结构、国标符号、夹断机理、三大工作区方程及转移/输出特性曲线。
    2. 熟练掌握 **沟道长度调制效应（$\lambda, V_A, r_{ds}$）**、衬底调制（体效应）、温度效应与击穿效应。
    3. 熟练运用 **直流通路与交流通路**、**图解分析法**（直流/交流负载线、截止失真与饱和失真）以及 **低频小信号微变等效模型**，定量计算静态工作点 $Q$ 与动态指标 $A_v、A_{vs}、R_i、R_o$。
    4. 深入掌握 **基本共源（CS）、带源极电阻 $R_s$ 共源、恒流源偏置共源、共漏（CD/源极跟随器）、共栅（CG）、有源负载共源** 以及 **多级级联（CS-CD、CS-CG Cascode）** 电路的分析方法。

---

## 4.1 金属-氧化物-半导体场效应三极管（MOSFET）

场效应三极管（Field Effect Transistor，**FET**）是利用输入回路的**电场效应**来控制输出回路电流的**电压控制电流器件（VCCS）**。由于导电沟道中仅有一种多数载流子参与导电，故又称为**单极型三极管**；因其栅极（$g$）与沟道之间有 $\mathrm{SiO_2}$ 绝缘层（MOSFET）或反偏 PN 结（JFET），直流输入电阻极高（$R_{GS}\sim 10^9\text{--}10^{15}\,\Omega$，$i_G \approx 0$）。

### 4.1.1 N 沟道增强型 MOSFET 的结构、符号与工作原理

1. **物理结构与国标符号**：
    - 在一块低掺杂 P 型硅衬底上扩散出两个高掺杂 $\mathrm{N}^+$ 区，分别引出**源极（Source, $s$）**和**漏极（Drain, $d$）**；在两区之间的表面覆盖一层极薄的 $\mathrm{SiO_2}$ 绝缘层（厚度 $t_{ox}$），其上淀积金属铝或重掺杂多晶硅作为**栅极（Gate, $g$）**，衬底引出第四电极 **B（Bulk/Substrate）**。
    - 沟道长度记为 $L$、沟道宽度记为 $W$（集成工艺通常 $W > L$）。
    - **国标符号判读**：栅极与沟道间断开表示绝缘；**虚线沟道**表示增强型（$v_{GS}=0$ 时无导电沟道）；**衬底箭头方向由 P 指向 N**（箭头指向沟道为 N 沟道，背离沟道为 P 沟道）；实际分立管常在内部将源极 $s$ 与衬底 $B$ 短接。

<figure class="ed-figure" markdown="span">
  ![图 4-1 N 沟道增强型 MOSFET 剖面结构与国标电路符号](../../assets/analog/ch04/c04-01-nmos-struct-sym.png)
  <figcaption>图 4-1 N 沟道增强型 MOSFET 剖面结构与国标电路符号（虚线代表增强型，箭头由 P 指向 N）</figcaption>
</figure>

2. **工作原理（双电压控制机理）**：
    - **$v_{GS}$ 对导电沟道的控制（$v_{DS}=0$ 时）**：
    - $v_{GS} \le 0$：栅极排斥电子、吸引空穴在表面形成空穴积累层，无导电沟道，$i_D = 0$。
    - $0 < v_{GS} < V_{TN}$：栅极正电场排斥表面空穴形成耗尽层，但尚未产生足够自由电子形成连续反型层，$i_D = 0$。
    - $v_{GS} \ge V_{TN}$：表面吸引大量自由电子形成 N 型**反型层（感生导电沟道）**，将源、漏两 $\mathrm{N}^+$ 区连通；$V_{TN}$ 称为**开启电压（阈值电压）**。$v_{GS}$ 越大，感生沟道越厚、电导越大。
    - **$v_{DS}$ 对沟道与预夹断的控制（$v_{GS} > V_{TN}$ 固定时）**：
    - 施加较小 $v_{DS} > 0$：电子由源极向漏极漂移形成漏极电流 $i_D$。沿沟道电位从 $0$（源端）线性升高到 $v_{DS}$（漏端），栅-沟道压降从源端 $v_{GS}$ 递减到漏端 $v_{GD} = v_{GS} - v_{DS}$，沟道呈**楔形分布**。
    - **预夹断临界条件**：当 $v_{DS}$ 增大到使漏端净栅压恰好等于开启电压，即

        $$
        v_{GD} = v_{GS} - v_{DS} = V_{TN} \quad \Longleftrightarrow \quad v_{DS} = v_{GS} - V_{TN}
        $$

        紧靠漏极处沟道厚度趋近于零，称为**预夹断**。
    - **饱和/恒流机理**：当 $v_{DS} > v_{GS} - V_{TN}$ 后，夹断点向源极微移形成夹断区，超出 $(v_{GS}-V_{TN})$ 的漏压几乎全部降落在夹断区上，沟道未夹断段的电压降维持 $(v_{GS}-V_{TN})$ 基本不变，因此 $i_D$ 不再随 $v_{DS}$ 显著增长而趋于**恒流（饱和）**，几乎仅受控于 $v_{GS}$。

3. **三大工作区大信号方程与特性曲线**：

| 工作区 | 电压判别条件 | 漏极电流大信号方程 | 核心物理特征与用途 |
| :--- | :--- | :--- | :--- |
| **截止区** | $v_{GS} < V_{TN}$ | $i_D = 0$ | 无导电沟道，等效开关“断开” |
| **可变电阻区**（非饱和区/线性区） | $v_{GS} > V_{TN}$ 且 $v_{DS} < v_{GS} - V_{TN}$ | $i_D = K_n \left[ 2(v_{GS} - V_{TN})v_{DS} - v_{DS}^2 \right]$ | 当 $v_{DS}$ 很小时，$i_D \approx 2K_n(v_{GS}-V_{TN})v_{DS}$，呈压控电阻 $r_{dso} = \dfrac{1}{2K_n(v_{GS}-V_{TN})}$，用于开关“导通”或压控电阻 |
| **饱和区**（恒流区/线性放大区） | $v_{GS} > V_{TN}$ 且 $v_{DS} \ge v_{GS} - V_{TN}$ | $i_D = K_n(v_{GS}-V_{TN})^2 = I_{DO}\left(\dfrac{v_{GS}}{V_{TN}} - 1\right)^2$ | 理想情况下 $i_D$ 仅受 $v_{GS}$ 平方律控制，**线性放大必须工作于此区** |

其中**电导常数** $K_n$ 与本征电导因子 $K_n'$ 定义为（单位：$\mathrm{mA/V^2}$ 或 $\mathrm{\mu A/V^2}$）：

$$
K_n = \frac{1}{2}\mu_n C_{ox}\frac{W}{L} = \frac{1}{2}K_n'\frac{W}{L}, \qquad I_{DO} = K_n V_{TN}^2 \quad (\text{即 } v_{GS}=2V_{TN}\text{ 时的饱和漏极电流})
$$

<figure class="ed-figure" markdown="span">
  ![图 4-2 N 沟道增强型 MOSFET 转移特性与输出特性曲线对应关系](../../assets/analog/ch04/c04-02-nmos-iv-transfer.png)
  <figcaption>图 4-2 N 沟道增强型 MOSFET 转移特性（$v_{DS}=5\,\mathrm{V}$）与输出特性曲线族的对应关系</figcaption>
</figure>

---

### 4.1.2 N 沟道耗尽型 MOSFET

在制造工艺中，预先在 $\mathrm{SiO_2}$ 绝缘层中掺入大量**正离子**，即使在 $v_{GS}=0$ 时，正离子电场已在 P 型衬底表面感生出 N 型导电沟道（符号中用**实线沟道**表示）：

- **$v_{GS} > 0$**：沟道进一步加宽，$i_D$ 增大（增强工作）；
- **$v_{GS} = 0$**：仍存在饱和漏极电流 $I_{DSS}$；
- **$V_P < v_{GS} < 0$**：沟道变窄，$i_D$ 减小；当 $v_{GS} \le V_P$（$V_P < 0$ 称为**夹断电压**）时，沟道完全消失，$i_D = 0$。
- **饱和区转移方程**（兼顾两种写法）：

    $$
    i_D = I_{DSS}\left(1 - \frac{v_{GS}}{V_P}\right)^2 = K_n(v_{GS} - V_P)^2, \qquad K_n = \frac{I_{DSS}}{V_P^2}
    $$

<figure class="ed-figure" markdown="span">
  ![图 4-3 N 沟道耗尽型 MOSFET 结构、国标符号与输出/转移特性曲线](../../assets/analog/ch04/c04-03-dmos-curves.png)
  <figcaption>图 4-3 N 沟道耗尽型 MOSFET 内部正离子感生沟道结构、符号及输出/转移特性曲线</figcaption>
</figure>

---

### 4.1.3 P 沟道 MOSFET 与各类 FET 特性全景对比

P 沟道 MOSFET 在 N 型衬底上制作 $\mathrm{P}^+$ 源漏区，导电载流子为空穴，衬底箭头由 P 沟道指向 N 衬底（**背离沟道**）。按规定电流以流入漏极方向为正，故 P 沟道正常工作时电压、电流极性全部与 N 沟道相反：

- **增强型 PMOS 放大条件**：$v_{GS} < V_{TP} < 0$，且 $v_{DS} \le v_{GS} - V_{TP} < 0$，漏极电流 $i_D = -K_p(v_{GS}-V_{TP})^2$（或记流出漏极电流 $i_{SD} = K_p(v_{SG}-|V_{TP}|)^2$）。
- **耗尽型 PMOS 放大条件**：夹断电压 $V_P > 0$，工作时 $v_{GS} < V_P$（可正、可零、可负），且 $v_{DS} \le v_{GS} - V_P < 0$。

<figure class="ed-figure" markdown="span">
  ![图 4-4 增强型、耗尽型 NMOS/PMOS 与 JFET 的输出与转移特性曲线全景对比](../../assets/analog/ch04/c04-04-all-fet-curves.png)
  <figcaption>图 4-4 全部六类场效应管（增强/耗尽 NMOS、PMOS 及 N/P 沟道 JFET）输出与转移特性全景对比</figcaption>
</figure>

---

### 4.1.4 沟道长度调制等四种重要物理效应

1. **沟道长度调制效应（Channel-Length Modulation）**：
    - 预夹断后，$v_{DS}$ 继续增大使夹断区向源极延伸，有效沟道长度 $L_{\text{eff}}$ 略微缩短，导致饱和区输出特性曲线并非完全水平而是**略微上翘**。
    - **修正饱和区方程**：

        $$
        i_D = K_n(v_{GS} - V_{TN})^2 (1 + \lambda v_{DS})
        $$

        其中 $\lambda$ 为**沟道长度调制系数**（$\lambda \approx \dfrac{0.1}{L}$，单位 $\mathrm{V}^{-1}$，$L$ 取 $\mathrm{\mu m}$）。将各条饱和区斜线向左反向延长，交于横轴一点 $-V_A = -1/\lambda$，$V_A$ 称为**厄利电压（Early 电压）**。
    - **小信号输出电阻**：

        $$
        r_{ds} = \left.\frac{\partial v_{DS}}{\partial i_D}\right|_{v_{GS}=\text{const}} = \frac{1}{\lambda K_n(V_{GSQ}-V_{TN})^2} \approx \frac{1}{\lambda I_{DQ}} = \frac{V_A}{I_{DQ}}
        $$

<figure class="ed-figure" markdown="span">
  ![图 4-5 沟道长度调制效应、厄利电压 VA 与输出电阻 rds 几何意义](../../assets/analog/ch04/c04-05-channel-mod.png)
  <figcaption>图 4-5 沟道长度调制效应：饱和区曲线上翘、厄利电压 $-V_A = -1/\lambda$ 与输出斜率 $1/r_{ds}$</figcaption>
</figure>

2. **衬底调制效应（体效应，Body Effect）**：
    - 集成电路中常将所有 NMOS 衬底统一接最低电位（$-V_{SS}$ 或地），当某管源极电位高于衬底（即 $v_{BS} < 0$）时，源-衬底 PN 结反偏加深，耗尽层变宽，开启电压 $V_{TN}$ 随 $|v_{BS}|$ 增大而升高，转移特性曲线向右平移。
3. **温度效应**：
    - 温度升高时，阈值电压 $|V_{TN}|$（约 $-2\,\mathrm{mV/^\circ C}$）和电导常数 $K_n$（载流子迁移率 $\mu_n$ 下降）均减小；在较大电流下 $K_n$ 下降占主导，导致 $I_D$ 随温度升高而**减小**（**负温度系数**），因此功率 MOSFET 不易发生热击穿，可直接并联扩流。
4. **击穿效应**：
    - **漏衬雪崩击穿**：$v_{DS}$ 超过 $V_{(BR)DS}$ 导致漏-衬底反偏 PN 结雪崩击穿；
    - **栅氧静电击穿**：$\mathrm{SiO_2}$ 绝缘层极薄（几纳米至几十纳米），几伏至几十伏的感应静电即可将其永久击穿，因此分立 MOSFET 内部常集成齐纳保护二极管。

---

### 4.1.5 MOSFET 的主要参数（原书表 4.1.1 速览）

- **直流参数**：开启电压 $V_{TN}/V_{TP}$（增强型）、夹断电压 $V_P$ 与饱和漏极电流 $I_{DSS}$（耗尽型）、直流输入电阻 $R_{GS} \ge 10^9\,\Omega$、漏源导通电阻 $r_{DS(\mathrm{on})}$。
- **交流小信号参数**：低频互导（跨导）$g_m = \left.\dfrac{\partial i_D}{\partial v_{GS}}\right|_{v_{DS}=\text{const}}$、低频输出电阻 $r_{ds}$。
- **极限参数**：最大漏极电流 $I_{DM}$、最大耗散功率 $P_{DM} = I_D V_{DS}$、漏源击穿电压 $V_{(BR)DS}$、栅源最大电压 $V_{(BR)GS}$。

| 典型型号 | 管型 | 阈值电压 $V_{TN}/V_{TP}$ | 导通电阻 $r_{DS(\mathrm{on})}$ | 低频互导 $g_m$ | $V_{(BR)DS}$ | $I_{DM}$ | $P_{DM}$ |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **2N7000** | E 型 NMOS | $2.1\,\mathrm{V}$ | $1.2\,\Omega$ | $320\,\mathrm{mS}$ | $60\,\mathrm{V}$ | $0.2\,\mathrm{A}$ | $0.4\,\mathrm{W}$ |
| **BSR202N** | E 型 NMOS | $0.95\,\mathrm{V}$ | $25\,\mathrm{m\Omega}$ | $17\,\mathrm{S}$ | $20\,\mathrm{V}$ | $3.8\,\mathrm{A}$ | $0.5\,\mathrm{W}$ |
| **BSS83P** | E 型 PMOS | $-1.5\,\mathrm{V}$ | $2\,\Omega$ | $0.47\,\mathrm{S}$ | $-60\,\mathrm{V}$ | $-0.33\,\mathrm{A}$ | $0.36\,\mathrm{W}$ |
| **J111** | N 沟道 JFET | $-3\text{--}-10\,\mathrm{V}$（$V_P$） | $<20\,\Omega$ | — | $-35\,\mathrm{V}$ | — | $0.35\,\mathrm{W}$ |

---

## 4.2 MOSFET 基本共源极放大电路

### 4.2.1 电路组成与工作原理

要使增强型 NMOS 管对微弱交流信号 $v_i$ 实现不失真放大，必须同时解决两大问题：**建立合适的静态工作点 $Q$**（使管子始终处于饱和区）以及 **实现信号的无损输入与电压放大输出**：

1. **各元件作用**：
    - **偏置电源 $V_{GG}$**：在栅-源间提供直流偏压，保证 $V_{GSQ} > V_{TN}$ 且静态工作点满足 $V_{GG} \gg |v_i|$，使输入交流信号“驮载”在直流偏压之上。
    - **漏极电源 $V_{DD}$**：保证 $V_{DSQ} > V_{GSQ} - V_{TN}$ 处于饱和区，同时为输出信号提供能量来源。
    - **漏极电阻 $R_d$**：将管子受控变化的漏极电流 $\Delta i_D$ 转化为漏极输出电压变化 $\Delta v_{DS} = -\Delta i_D R_d$（实现电流→电压转换与反相放大）。
2. **动态信号传递过程**（$v_i$ 正半周为例）：

    $$
    v_i \uparrow \;\longrightarrow\; v_{GS} = V_{GSQ}+v_i \uparrow \;\longrightarrow\; i_D = K_n(v_{GS}-V_{TN})^2 \uparrow \;\longrightarrow\; v_{DS} = V_{DD} - i_D R_d \downarrow
    $$

    可见输出电压交流分量 $v_o = v_{ds}$ 与输入信号 $v_i$ **相位相反**（反相电压放大器）。

### 4.2.2 直流通路、交流通路与静态工作点解析估算

- **直流通路画法**（用于求静态工作点 $Q$）：令交流信号源 $v_i = 0$（电压源短路、电流源开路），**电容视为开路**、电感视为短路。
- **交流通路画法**（用于求动态指标 $A_v, R_i, R_o$）：**大耦合/旁路电容视为短路**，大电感视为开路，**直流电源置零**（直流恒压源 $V_{DD}, V_{GG}$ 视为交流接地，直流恒流源视为交流开路）。

<figure class="ed-figure" markdown="span">
  ![图 4-6 基本共源极放大电路原电路、直流通路与交流通路](../../assets/analog/ch04/c04-06-basic-cs-dc-ac.png)
  <figcaption>图 4-6 基本共源极放大电路原电路（左）、直流通路（中）与交流通路（右）</figcaption>
</figure>

**静态工作点解析估算标准步骤（假设—求解—校验）**：

1. 先假设 NMOS 工作在饱和区，列出方程组：

    $$
    V_{GSQ} = V_{GG}, \qquad I_{DQ} = K_n(V_{GSQ} - V_{TN})^2, \qquad V_{DSQ} = V_{DD} - I_{DQ}R_d
    $$

2. **必须检验饱和区条件**：$V_{GSQ} > V_{TN}$ 且 $V_{DSQ} > V_{GSQ} - V_{TN} > 0$。若不满足，说明假设错误（管子进入截止区或可变电阻区），须改用对应区方程重新求解。

> **【例 4.2.1 教材典型例题】** 基本共源电路中已知 $V_{GG}=2\,\mathrm{V}, V_{DD}=5\,\mathrm{V}, V_{TN}=1\,\mathrm{V}, K_n=0.2\,\mathrm{mA/V^2}, R_d=12\,\mathrm{k\Omega}$，求静态工作点 $Q$。
>
> **解**：假设工作在饱和区：
>
> $$
> V_{GSQ} = V_{GG} = 2\,\mathrm{V}, \qquad I_{DQ} = 0.2 \times (2 - 1)^2 = 0.2\,\mathrm{mA}, \qquad V_{DSQ} = 5 - 0.2 \times 12 = 2.6\,\mathrm{V}
> $$
>
> **检验**：$V_{DSQ} = 2.6\,\mathrm{V} > V_{GSQ} - V_{TN} = 1\,\mathrm{V} > 0$，饱和区假设成立，结果即为所求。

### 4.2.3 实际分压式偏置电路与习惯画法

实用电路不会使用单独的 $V_{GG}$ 电池，而是采用单一电源 $V_{DD}$ 通过 $R_{g1}, R_{g2}$ 分压提供静态栅压，并用耦合电容 $C_1$ 实现“隔直通交”；习惯画法省略电源符号，仅保留非接地端标注 $+V_{DD}$：

<figure class="ed-figure" markdown="span">
  ![图 4-7 分压式偏置共源放大电路及其工程习惯画法](../../assets/analog/ch04/c04-07-cs-divider-habit.png)
  <figcaption>图 4-7 分压式偏置共源极放大电路（左）及其省略电源符号的习惯画法（右）</figcaption>
</figure>

---

## 4.3 图解分析法

### 4.3.1 静态工作点与动态正常工作图解

在输出特性曲线族上画出**直流负载线**方程：

$$
v_{DS} = V_{DD} - i_D R_d
$$

它由横轴截距 $M(V_{DD},\, 0)$ 与纵轴截距 $N(0,\, V_{DD}/R_d)$ 连线确定（斜率为 $-1/R_d$）；直流负载线与 $v_{GS}=V_{GSQ}$ 那条输出特性曲线的交点即为静态工作点 $Q(V_{DSQ}, I_{DQ})$。加入小信号 $v_i$ 后，瞬时工作点沿直流负载线在 $Q'$ 与 $Q''$ 间来回移动：

<figure class="ed-figure" markdown="span">
  ![图 4-8 共源极放大电路正常工作情况的图解分析](../../assets/analog/ch04/c04-08-graphical-normal.png)
  <figcaption>图 4-8 基本共源极放大电路动态正常工作图解（验证反相放大关系、估算增益与最大不失真输出）</figcaption>
</figure>

### 4.3.2 静态工作点对波形失真的影响（截止失真 vs 饱和失真）

若静态工作点 $Q$ 偏置不当或输入幅度过大，动态轨迹会进入非放大区产生**非线性失真**：

| 失真类型 | 成因（$Q$ 点位置） | 漏极电流 $i_D$ 波形 | 输出电压 $v_{DS}(v_o)$ 波形 | 消除措施 |
| :--- | :--- | :--- | :--- | :--- |
| **截止失真** | $Q$ 点**过低**（靠近截止区，$V_{GSQ}$ 太小） | 负半周**切底** | 正半周**切顶**（被削平在 $V_{DD}$） | 适当提高 $V_{GSQ}$（增大 $R_{g2}$ 或减小 $R_{g1}$） |
| **饱和失真**（可变电阻区失真） | $Q$ 点**过高**（靠近可变电阻区，$V_{GSQ}$ 过大或 $R_d$ 过大） | 正半周**切顶** | 负半周**切底**（被削平在 $V_{DSS}$） | 适当降低 $V_{GSQ}$、减小 $R_d$ 或提高 $V_{DD}$ |

<figure class="ed-figure" markdown="span">
  ![图 4-9 NMOS 共源放大电路截止失真与饱和失真图解波形](../../assets/analog/ch04/c04-09-graphical-distortion.png)
  <figcaption>图 4-9 NMOS 共源极放大电路的截止失真（左，输出切顶）与饱和失真（右，输出切底）图解对比</figcaption>
</figure>

### 4.3.3 阻容耦合电路的交流负载线

当输出端通过耦合电容 $C_{b2}$ 接入负载电阻 $R_L$ 时，直流通道只流过 $R_d$，而交流信号电流同时流过 $R_d$ 与 $R_L$ 的并联等效负载 $R_L' = R_d \parallel R_L$：

- **交流负载线画法**：过静态工作点 $Q(V_{DSQ}, I_{DQ})$，作斜率为 $-\dfrac{1}{R_L'}$ 的直线；它比直流负载线更陡峭，与横轴交点为：

    $$
    v_{DS(\max)} = V_{DSQ} + I_{DQ}R_L' < V_{DD}
    $$

- **最大不失真输出电压幅度**：

    $$
    V_{om} = \min\Big(V_{DSQ} - V_{DSS},\quad I_{DQ}R_L'\Big)
    $$

    可见接入负载 $R_L$ 后，交流负载线变陡，动态不失真输出摆幅**减小**。

<figure class="ed-figure" markdown="span">
  ![图 4-10 阻容耦合共源放大电路的直流负载线与交流负载线](../../assets/analog/ch04/c04-10-ac-load-line.png)
  <figcaption>图 4-10 阻容耦合共源极放大电路：直流负载线（斜率 $-1/R_d$）与交流负载线（过 $Q$ 点，斜率 $-1/R_L'$）</figcaption>
</figure>

> **图解法的适用范围**：适合直观理解交直流共存、失真原因和大信号摆幅分析；缺点是不能分析高频响应，也难以计算 $R_i、R_o$ 等精确动态参数——因此动态指标定量计算必须使用**小信号模型分析法**。

---

## 4.4 小信号模型分析法

### 4.4.1 MOSFET 的低频小信号微变等效模型

在静态工作点 $Q$ 附近，利用泰勒展开对非线性伏安关系进行线性化，即可严格推导出 MOSFET 的低频小信号模型及其参数公式（康华光第 7 版 §4.4.1）：

1. **小信号线性化条件与跨导 $g_m$ 的严格推导**（先忽略沟道长度调制，$\lambda = 0$）：
    设栅-源总电压 $v_{GS} = V_{GSQ} + v_{gs}$，代入饱和区平方律方程展开：

    $$
    \begin{aligned}
    i_D &= K_n(v_{GS} - V_{TN})^2 = K_n\big[(V_{GSQ} - V_{TN}) + v_{gs}\big]^2 \\
    &= \underbrace{K_n(V_{GSQ} - V_{TN})^2}_{I_{DQ}\text{（直流静态分量）}} + \underbrace{2K_n(V_{GSQ} - V_{TN}) v_{gs}}_{i_d\text{（线性小信号分量）}} + \underbrace{K_n v_{gs}^2}_{\text{二次非线性失真项}}
    \end{aligned}
    $$

    要使漏极电流变化量与输入电压成线性关系，必须令二次项远小于一次项，即满足**小信号条件**：

    $$
    K_n v_{gs}^2 \ll 2K_n(V_{GSQ} - V_{TN})\lvert v_{gs} \rvert \quad \Longleftrightarrow \quad \lvert v_{gs} \rvert \ll 2(V_{GSQ} - V_{TN})
    $$

    忽略二次项后得 $i_d = g_m v_{gs}$。定义**低频互导（跨导）$g_m$** 并结合 $I_{DQ} = K_n(V_{GSQ}-V_{TN})^2 \implies V_{GSQ}-V_{TN} = \sqrt{I_{DQ}/K_n}$ 写出其三种等价表达式：

    $$
    g_m = \left.\frac{\partial i_D}{\partial v_{GS}}\right|_Q = 2K_n(V_{GSQ} - V_{TN}) = 2\sqrt{K_n I_{DQ}} = \frac{2 I_{DQ}}{V_{GSQ} - V_{TN}}
    $$

    （同理，对增强型 PMOS：$g_m = 2K_p(V_{TP}-V_{GSQ}) > 0$；对耗尽型 NMOS/JFET：对 $i_D = I_{DSS}(1-v_{GS}/V_P)^2$ 求偏导得 $g_m = -\dfrac{2I_{DSS}}{V_P}\left(1-\dfrac{V_{GSQ}}{V_P}\right) > 0$。）

2. **沟道长度调制与低频输出电阻 $r_{ds}$ 的严格推导**（$\lambda \ne 0$）：
    当考虑沟道长度调制效应时，$i_D = f(v_{GS}, v_{DS}) = K_n(v_{GS}-V_{TN})^2(1+\lambda v_{DS})$。在 $Q$ 点作全微分得交流增量方程：

    $$
    i_d = \left.\frac{\partial i_D}{\partial v_{GS}}\right|_Q v_{gs} + \left.\frac{\partial i_D}{\partial v_{DS}}\right|_Q v_{ds} = g_m v_{gs} + \frac{1}{r_{ds}} v_{ds}
    $$

    对 $v_{DS}$ 求偏导即得**低频输出电导 $1/r_{ds}$ 与输出电阻 $r_{ds}$**：

    $$
    \frac{1}{r_{ds}} = \left.\frac{\partial i_D}{\partial v_{DS}}\right|_Q = \lambda K_n(V_{GSQ} - V_{TN})^2 = \frac{\lambda I_{DQ}}{1 + \lambda V_{DSQ}} \approx \lambda I_{DQ}
    $$

    $$
    \Longrightarrow \quad r_{ds} = \frac{1}{\lambda K_n(V_{GSQ}-V_{TN})^2} \approx \frac{1}{\lambda I_{DQ}} = \frac{V_A}{I_{DQ}}
    $$

3. **模型结构要点**（不论 NMOS 还是 PMOS、增强型还是耗尽型，**小信号模型电路结构完全相同，且 $g_m > 0$**）：
    - **栅-源间开路**（$i_g = 0$，输入电阻 $r_{gs} \to \infty$）；
    - **漏-源间受控电流源 $g_m v_{gs}$**（电流由 $d$ 流向 $s$，与 $v_{gs}$ 关联）；计及沟道长度调制时在 $d\text{-}s$ 间并联 $r_{ds}$。

<figure class="ed-figure" markdown="span">
  ![图 4-11 MOSFET 低频小信号微变等效模型（忽略与考虑沟道长度调制效应）](../../assets/analog/ch04/c04-11-small-signal-model.png)
  <figcaption>图 4-11 MOSFET 低频小信号等效模型：$\lambda=0$ 简化模型（上）与 $\lambda\ne 0$ 含 $r_{ds}$ 模型（下）</figcaption>
</figure>

---

### 4.4.2 三种典型共源极放大电路完整分析（教材/PPT 经典例题）

#### 1. 分压式偏置共源极放大电路（例 4.4.1）

已知 $V_{DD}=5\,\mathrm{V}, V_{TN}=1\,\mathrm{V}, K_n=0.8\,\mathrm{mA/V^2}, \lambda=0.02\,\mathrm{V}^{-1}, R_{g1}=60\,\mathrm{k\Omega}, R_{g2}=40\,\mathrm{k\Omega}, R_d=3.9\,\mathrm{k\Omega}$：

1. **静态分析（直流通路）**：

    $$
    V_{GSQ} = \frac{R_{g2}}{R_{g1}+R_{g2}}V_{DD} = \frac{40}{60+40}\times 5 = 2\,\mathrm{V}
    $$

    $$
    I_{DQ} = K_n(V_{GSQ}-V_{TN})^2 = 0.8\times(2-1)^2 = 0.8\,\mathrm{mA}, \qquad V_{DSQ} = 5 - 0.8\times 3.9 = 1.88\,\mathrm{V}
    $$

    校验 $V_{DSQ} = 1.88\,\mathrm{V} > V_{GSQ}-V_{TN}=1\,\mathrm{V}$，工作在饱和区。
2. **微变参数与动态指标（小信号等效电路）**：

    $$
    g_m = 2K_n(V_{GSQ}-V_{TN}) = 1.6\,\mathrm{mA/V}, \qquad r_{ds} = \frac{1}{\lambda K_n(V_{GSQ}-V_{TN})^2} = 62.5\,\mathrm{k\Omega}
    $$

    - **电压增益**：$A_v = \dfrac{v_o}{v_i} = -g_m(r_{ds}\parallel R_d)$（若接负载 $R_L$，则为 $-g_m(r_{ds}\parallel R_d\parallel R_L)$）
    - **输入电阻**：$R_i = R_{g1}\parallel R_{g2} = 24\,\mathrm{k\Omega}$（受偏置分压电阻限制，栅极高阻未充分体现）
    - **输出电阻**：$R_o = R_d \parallel r_{ds} \approx R_d = 3.9\,\mathrm{k\Omega}$

<figure class="ed-figure" markdown="span">
  ![图 4-12 例 4.4.1 分压式偏置共源放大电路直流通路与小信号等效电路](../../assets/analog/ch04/c04-12-ex441-divider-cs.png)
  <figcaption>图 4-12 分压式偏置共源极放大电路（例 4.4.1）：直流通路（左）与低频小信号等效电路（右）</figcaption>
</figure>

#### 2. 带源极电阻 $R_s$ 的共源极放大电路（例 4.4.2）

引入源极电阻 $R_s$ 可利用直流负反馈**稳定静态工作点**（$T\uparrow \Rightarrow I_{DQ}\downarrow \Rightarrow V_S=I_{DQ}R_s\downarrow \Rightarrow V_{GSQ}=V_G-V_S\uparrow \Rightarrow I_{DQ}\uparrow$）。

已知双电源 $V_{DD}=V_{SS}=5\,\mathrm{V}, V_{TN}=1\,\mathrm{V}, K_n=0.5\,\mathrm{mA/V^2}, \lambda=0, R_d=10\,\mathrm{k\Omega}, R_s=0.5\,\mathrm{k\Omega}, R_{si}=4\,\mathrm{k\Omega}, R_{g1}=150\,\mathrm{k\Omega}, R_{g2}=47\,\mathrm{k\Omega}$：

1. **静态分析**：由 $V_G = \dfrac{R_{g2}}{R_{g1}+R_{g2}}(V_{DD}+V_{SS}) - V_{SS}$、$V_S = I_{DQ}R_s - V_{SS}$，得 $V_{GSQ} = V_G - V_S = \dfrac{R_{g2}}{R_{g1}+R_{g2}}(V_{DD}+V_{SS}) - I_{DQ}R_s$，联立 $I_{DQ}=K_n(V_{GSQ}-V_{TN})^2$ 解得 $V_{GSQ}=2.1\,\mathrm{V},\ I_{DQ}=0.58\,\mathrm{mA},\ V_{DSQ}=V_{DD}+V_{SS}-I_{DQ}(R_d+R_s)=3.91\,\mathrm{V}$（满足饱和区）。
2. **动态指标完整推导（$R_s$ 无旁路电容时）**：
    - **电压增益 $A_v$ 推导**：
    - 当 $\lambda = 0$（$r_{ds} \to \infty$）时，漏极电流 $i_d = g_m v_{gs}$ 全部流过 $R_s$，由输入回路 KVL 得：

        $$
        v_i = v_{gs} + i_d R_s = v_{gs} + g_m v_{gs} R_s = (1 + g_m R_s)v_{gs} \quad \Longrightarrow \quad v_{gs} = \frac{v_i}{1 + g_m R_s}
        $$

        输出电压 $v_o = -i_d R_d = -g_m v_{gs} R_d$，代入 $v_{gs}$ 得：

        $$
        A_v = \frac{v_o}{v_i} = -\frac{g_m R_d}{1 + g_m R_s} \approx -7.1, \qquad A_{vs} = \frac{R_i}{R_{si}+R_i}A_v \approx -6.39
        $$

    - **当 $\lambda \ne 0$（严格计及 $r_{ds}$）时**：列写输入 KVL、输出关系及漏极 KCL：

        $$
        v_{gs} = v_i - i_d R_s, \qquad v_o = -i_d R_d, \qquad v_{ds} = v_o - i_d R_s = -i_d(R_d + R_s)
        $$

        $$
        i_d = g_m v_{gs} + \frac{v_{ds}}{r_{ds}} = g_m(v_i - i_d R_s) - \frac{R_d + R_s}{r_{ds}} i_d
        $$

        移项整理 $i_d\left(1 + g_m R_s + \dfrac{R_d + R_s}{r_{ds}}\right) = g_m v_i$，于是：

        $$
        A_v = \frac{-i_d R_d}{v_i} = -\frac{g_m R_d}{1 + g_m R_s + \dfrac{R_d + R_s}{r_{ds}}}
        $$

        当 $r_{ds} \gg R_d + R_s$ 时，退化为上述简化公式。
    - **输入电阻**：$R_i = R_{g1}\parallel R_{g2} \approx 35.79\,\mathrm{k\Omega}$（注意：$R_i$ 不含信号源内阻 $R_{si}$！）
    - **输出电阻 $R_o$ 的加压求流法严格推导（核心考点！）**：
    - 当 $\lambda = 0$（$r_{ds}\to\infty$）时，受控电流源支路串接 $R_s$ 呈开路态，管子输出电阻 $R_o' \to \infty$，故 $R_o = R_d$；
    - **当 $\lambda \ne 0$（计及 $r_{ds}$）时**：令独立输入源 $v_s = 0$（故栅极交流接地 $v_g = 0$），移去负载（先不含 $R_d$ 求管子漏极看入电阻 $R_o'$），在漏极施加测试电压 $v_t$、测其流入电流 $i_d$。因 $v_g = 0$，有：

        $$
        v_{gs} = v_g - v_s = 0 - i_d R_s = -i_d R_s
        $$

        流过 $r_{ds}$ 的电流为 $i_{rds} = i_d - g_m v_{gs} = i_d + g_m R_s i_d = (1 + g_m R_s)i_d$，由漏极到地的 KVL 得：

        $$
        v_t = i_{rds} r_{ds} + i_d R_s = (1 + g_m R_s) r_{ds}\, i_d + R_s\, i_d = \big[r_{ds} + (1 + g_m r_{ds})R_s\big] i_d
        $$

        故从漏极看入的管子输出电阻与电路总输出电阻分别为：

        $$
        R_o' = \frac{v_t}{i_d} = r_{ds} + (1 + g_m r_{ds})R_s = (1 + g_m R_s)r_{ds} + R_s, \qquad R_o = R_d \parallel R_o'
        $$

        可见源极串联电阻 $R_s$ 使管子的输出电阻被**放大了约 $(1 + g_m R_s)$ 倍**（这是源极负反馈/恒流源提高输出阻抗的根本依据！）。
    - **工程折中**：若既要稳静态工作点又不希望损失交流增益，可在 $R_s$ 两端并联大容量**源极旁路电容 $C_s$**（对直流开路保留稳压反馈，对交流短路恢复满增益 $A_v = -g_m R_d$）。

<figure class="ed-figure" markdown="span">
  ![图 4-13 例 4.4.2 带源极电阻 Rs 的共源电路、小信号等效电路与含 rds 输出电阻等效电路](../../assets/analog/ch04/c04-13-ex442-rs-cs.png)
  <figcaption>图 4-13 带源极电阻 $R_s$ 的共源极放大电路（例 4.4.2）：原电路（左）、小信号模型（中）与计及 $r_{ds}$ 求 $R_o$ 的等效电路（右）</figcaption>
</figure>

#### 3. 双电源恒流源偏置共源极放大电路（例 4.4.3）

用直流恒流源 $I$ 替代源极偏置电阻，并接旁路电容 $C_s$，栅极单电阻 $R_g$ 接地：

- **静态**：$V_G = 0$，$I_{DQ} = I$ 严格恒定，由 $I = K_n(V_{GSQ}-V_{TN})^2$ 反解 $V_{GSQ}$，得 $V_S = -V_{GSQ}$，$V_{DSQ} = V_{DD} - I R_d + V_{GSQ}$。
- **动态**：恒流源交流开路、$C_s$ 交流短路，故 $A_v = -g_m R_d$，$R_i = R_g$（可取 $\mathrm{M\Omega}$ 级充分发挥高输入阻抗优势），$R_o = R_d \parallel r_{ds}$。

<figure class="ed-figure" markdown="span">
  ![图 4-14 例 4.4.3 双电源恒流源偏置共源放大电路与小信号等效电路](../../assets/analog/ch04/c04-14-ex443-isrc-cs.png)
  <figcaption>图 4-14 双电源恒流源偏置共源极放大电路（例 4.4.3）：原电路（左）与小信号等效电路（右）</figcaption>
</figure>

---

## 4.5 共漏极（源极跟随器）和共栅极放大电路及三种组态比较

### 4.5.1 共漏极放大电路（CD / 源极跟随器）

信号从栅极输入、源极输出，漏极接 $V_{DD}$ 为交流公共端（图 4-15）。在交流小信号等效电路中，$r_{ds}$ 与 $R_s$（若接负载 $R_L$ 则记 $R_L' = R_s \parallel R_L$）均并联在源极 $s$ 与交流地之间：

1. **电压增益 $A_v$ 推导**：
    对源极节点列写 KCL：受控电流 $g_m v_{gs}$ 全部流经并联等效电阻 $R_s \parallel r_{ds}$，故输出电压为：

    $$
    v_o = g_m v_{gs} (R_s \parallel r_{ds})
    $$

    对输入回路列写 KVL：$v_i = v_{gs} + v_o$，代入 $v_o$ 得：

    $$
    v_i = v_{gs} + g_m v_{gs}(R_s \parallel r_{ds}) = \big[1 + g_m(R_s \parallel r_{ds})\big] v_{gs}
    $$

    两式相除即得电压增益（若接负载 $R_L$，将 $R_s$ 换为 $R_s \parallel R_L$）：

    $$
    A_v = \frac{v_o}{v_i} = \frac{g_m(R_s \parallel r_{ds})}{1 + g_m(R_s \parallel r_{ds})} < 1 \quad (\text{同相，且当 } g_m(R_s\parallel r_{ds}) \gg 1 \text{ 时 } A_v \approx 1)
    $$

2. **输入电阻**：栅极开路（$i_g = 0$），故 $R_i = R_{g1}\parallel R_{g2}$（若采用单栅阻偏置则 $R_i = R_g$，阻值极高）。
3. **输出电阻 $R_o$ 严格推导（加压求流法）**：
    令输入独立源置零（$v_s = 0 \implies$ 栅极交流接地 $v_g = 0$），在输出源极端施加测试电压 $v_t$、流入电流记为 $i_t$：
    - 栅-源控制电压：$v_{gs} = v_g - v_s = 0 - v_t = -v_t$；
    - 对源极节点列写 KCL（流入电流 $i_t$ 加上受控电流 $g_m v_{gs}$ 等于流经 $R_s$ 和 $r_{ds}$ 入地的电流）：

        $$
        i_t + g_m v_{gs} = \frac{v_t}{R_s} + \frac{v_t}{r_{ds}} \quad \xrightarrow{v_{gs} = -v_t} \quad i_t = v_t\left(\frac{1}{R_s} + \frac{1}{r_{ds}} + g_m\right)
        $$

    - 由此得输出电阻：

        $$
        R_o = \frac{v_t}{i_t} = \frac{1}{\dfrac{1}{R_s} + \dfrac{1}{r_{ds}} + g_m} = \frac{1}{g_m} \parallel R_s \parallel r_{ds} \approx \frac{1}{g_m} \quad (\text{极低，带载能力强！})
        $$

<figure class="ed-figure" markdown="span">
  ![图 4-15 共漏极（源极跟随器）原电路、小信号等效电路与输出电阻等效电路](../../assets/analog/ch04/c04-15-cd-source-follower.png)
  <figcaption>图 4-15 共漏极（源极跟随器）放大电路：原电路（左）、小信号模型（中）与求 $R_o$ 的测试电路（右）</figcaption>
</figure>

---

### 4.5.2 共栅极放大电路（CG）

信号从源极输入、漏极输出，栅极经大电容 $C_g$ 交流接地为公共端（图 4-16）。记漏极交流等效负载 $R_d' = R_d \parallel R_L$（空载时 $R_d' = R_d$）：

1. **电压增益 $A_v$ 严格推导（含 $r_{ds}$ 精确式与近似式）**：
    - 因栅极交流接地（$v_g = 0$），故 $v_{gs} = v_g - v_s = -v_i$，且 $v_{ds} = v_o - v_i$；
    - 对漏极节点列写 KCL（流经 $R_d'$ 流出到地的电流加上流经沟道向下到源极的电流之和为零）：

        $$
        \frac{v_o}{R_d'} + g_m v_{gs} + \frac{v_o - v_i}{r_{ds}} = 0
        $$

    - 代入 $v_{gs} = -v_i$ 并分离 $v_o$ 与 $v_i$：

        $$
        v_o\left(\frac{1}{R_d'} + \frac{1}{r_{ds}}\right) = v_i\left(g_m + \frac{1}{r_{ds}}\right)
        $$

    - 两边同乘 $R_d'$ 即得精确电压增益（表 4.5.1 原式）：

        $$
        A_v = \frac{v_o}{v_i} = \frac{\left(g_m + \dfrac{1}{r_{ds}}\right)R_d'}{1 + \dfrac{R_d'}{r_{ds}}} \xrightarrow{r_{ds} \gg R_d',\; g_m r_{ds} \gg 1} g_m R_d' = g_m(R_d \parallel R_L) \quad (\text{高增益且同相！})
        $$

2. **输入电阻 $R_i$ 严格推导**：
    从源极流入的信号电流 $i_i$ 恰好等于漏极流向地电阻 $R_d'$ 的电流（忽略偏置支路分流时），即 $i_i = \dfrac{v_o}{R_d'}$：

    $$
    R_i = \frac{v_i}{i_i} = \frac{v_i}{v_o / R_d'} = \frac{R_d'}{A_v} = \frac{r_{ds} + R_d'}{1 + g_m r_{ds}} \xrightarrow{r_{ds} \gg R_d',\; g_m r_{ds} \gg 1} \frac{1}{g_m}
    $$

    （若计及源极偏置电阻 $R_s$，则总输入电阻为 $R_i' = R_s \parallel R_i$；源电压增益 $A_{vs} = \dfrac{R_i}{R_{si}+R_i}A_v \approx \dfrac{g_m R_d'}{1 + g_m R_{si}}$。）
3. **输出电阻 $R_o$**：
    令 $v_s = 0$（当信号源内阻 $R_{si} = 0$ 时源极交流接地），从漏极看入的管子电阻即为 $r_{ds}$，故 $R_o = R_d \parallel r_{ds} \approx R_d$（若计及 $R_{si}$ 串在源极，则同带 $R_s$ 共源电路，管子输出电阻升为 $r_{ds} + (1 + g_m r_{ds})R_{si}$）。

<figure class="ed-figure" markdown="span">
  ![图 4-16 共栅极放大电路原电路、直流通路与小信号等效电路](../../assets/analog/ch04/c04-16-cg-amplifier.png)
  <figcaption>图 4-16 共栅极（CG）放大电路：原电路（左）、直流通路（中）与小信号等效电路（右）</figcaption>
</figure>

---

### 4.5.3 MOSFET 三种基本放大电路全面对比（原书表 4.5.1）

> **三种组态快速判别口诀**：不要死找“接地端”，只需找**信号输入端**和**信号输出端**，**剩下的那个电极就是公共端**！

| 组态名称 | 原书原理电路 | 电压增益 $A_v = v_o/v_i$ | 输入电阻 $R_i$ | 输出电阻 $R_o$ | 核心特点与典型用途 |
| :--- | :---: | :--- | :---: | :--- | :--- |
| **共源极（CS）**（反相电压放大） | ![共源](../../assets/analog/ch04/img_451_cs.png) | $A_v = -g_m(R_d\parallel r_{ds})$ | 很高 | $R_o = R_d\parallel r_{ds}$ | 电压增益高、输入输出**反相**、$R_i$ 大，作多级放大中间级 |
| **共漏极（CD）**（源极跟随器） | ![共漏](../../assets/analog/ch04/img_451_cd.png) | $A_v = \dfrac{g_m(R_s\parallel r_{ds})}{1+g_m(R_s\parallel r_{ds})} \lesssim 1$ | 很高 | $R_o = \dfrac{1}{g_m}\parallel R_s\parallel r_{ds}$ | **同相电压跟随**、高 $R_i$ 低 $R_o$，作输入级、输出级或缓冲阻抗变换 |
| **共栅极（CG）**（电流跟随器） | ![共栅](../../assets/analog/ch04/img_451_cg.png) | $A_v = \dfrac{(g_m+1/r_{ds})R_d}{1+R_d/r_{ds}} \approx g_m R_d$ | $R_i \approx \dfrac{1}{g_m}$ | $R_o = R_d\parallel r_{ds}$ | 电压增益高、**同相**、电流跟随、$R_i$ 小，**无密勒效应**，专用于高频/宽带放大 |

---

## 4.6 有源负载、MOSFET 大信号工作状态与开关应用

1. **MOSFET 做有源负载（集成电路核心结构）**：
    - 在硅片上制作大阻值多晶硅电阻面积巨大，因此集成电路常用第二只 MOSFET（$T_2$）替代 $R_d$。
    - **二极管接法增强型 NMOS 负载小信号等效电阻与增益推导**：
        $T_2$ 的栅-漏短接（$v_{GS2} = v_{DS2}$，只要 $v_{GS2} > V_{TN}$ 就自动满足 $v_{DS2} > v_{GS2}-V_{TN}$，恒处于饱和区）。对其两端加小信号测试电压 $v_t$，因栅-漏短接有 $v_{gs2} = v_{ds2} = v_t$，流过 $T_2$ 的电流为：

        $$
        i_t = g_{m2} v_{gs2} + \frac{v_{ds2}}{r_{ds2}} = \left(g_{m2} + \frac{1}{r_{ds2}}\right)v_t \quad \Longrightarrow \quad r_{\text{eq}} = \frac{v_t}{i_t} = \frac{1}{g_{m2}} \parallel r_{ds2} \approx \frac{1}{g_{m2}}
        $$

        又 $T_1$ 与 $T_2$ 串联，静态漏极电流必然相等（$I_{DQ1} = I_{DQ2} = I_{DQ}$），代入 $g_m = 2\sqrt{K_n I_{DQ}}$ 且同片工艺下 $\mu_n C_{ox}$ 相同，即得增益仅由几何宽长比决定的经典结论：

        $$
        A_v = -g_{m1}\left(r_{ds1}\parallel r_{ds2}\parallel \frac{1}{g_{m2}}\right) \approx -\frac{g_{m1}}{g_{m2}} = -\frac{2\sqrt{K_{n1} I_{DQ}}}{2\sqrt{K_{n2} I_{DQ}}} = -\sqrt{\frac{K_{n1}}{K_{n2}}} = -\sqrt{\frac{(W/L)_1}{(W/L)_2}}
        $$

    - **恒流源有源负载**（$T_2$ 为栅极接恒压 $V_B$ 的 PMOS）：等效负载电阻高达 $r_{ds2}$，单级增益可达 $A_v = -g_{m1}(r_{ds1}\parallel r_{ds2})$（数十至上百倍）。
2. **大信号电压传输特性与开关应用**：
    - 随着 $v_I$ 从 $0$ 增大至 $V_{DD}$，共源电路依次经历**截止区**（$v_I < V_{TN},\ v_O=V_{DD}$）→ **饱和放大区**（线性斜坡，斜率即电压增益）→ **可变电阻导通区**（输出低电平 $V_{OL} \approx \dfrac{r_{dso}}{R_d + r_{dso}}V_{DD}$，其中 $r_{dso} = \dfrac{1}{2K_n(v_{GS}-V_{TN})}$）。
    - 若将 $R_d$ 换成与 NMOS 互补的 PMOS 管（栅极同接 $v_I$），即构成**CMOS 反相器**：任意稳态下总有一管导通、一管截止，静态电流与静态功耗几乎为零。

<figure class="ed-figure" markdown="span">
  ![图 4-17 增强型 MOS 有源负载电路、大信号传输特性与 MOSFET 开关工作状态](../../assets/analog/ch04/c04-17-active-load-switch.png)
  <figcaption>图 4-17 增强型 MOS 有源负载共源电路（左）及大信号电压传输特性曲线（中、右）</figcaption>
</figure>

---

## 4.7 多级放大电路（CS-CD 与 CS-CG Cascode）

多级放大电路的总电压增益等于各级**计及后级输入电阻作负载**时的单级增益之积：$A_v = A_{v1}\cdot A_{v2}\cdots A_{vn}$。直接耦合多级电路静态分析须联立求解各级方程；阻容耦合则各级静态独立。

1. **共源—共漏（CS-CD）组合放大电路（例 4.7.1）**：
    - 第一级 CS 提供高电压增益，第二级 CD（源极跟随器）具有极高输入电阻（几乎不对前级分流）和极低输出电阻（强带载能力）：

        $$
        A_v = A_{v1}\cdot A_{v2} = \big(-g_{m1} R_{d1}\big)\cdot \frac{g_{m2}(R_{s2}\parallel R_L)}{1 + g_{m2}(R_{s2}\parallel R_L)}
        $$

2. **共源—共栅（CS-CG，Cascode）组合放大电路（例 4.7.2）**：
    - $T_1$（CS）漏极直耦 $T_2$（CG）源极，两管静态电流相等 $I_{D1}=I_{D2}$；
    - 第一级负载为 $T_2$ 的共栅输入电阻 $R_{i2} \approx 1/g_{m2}$，故第一级增益很小 $A_{v1} = -g_{m1}\cdot\dfrac{1}{g_{m2}} \approx -1$（**彻底消除 $T_1$ 的密勒倍增效应，大幅展宽高频上限 $f_H$**）；
    - 第二级 CG 恢复高增益 $A_{v2} = g_{m2}R_{d2}$，总增益保持与单管共源相同：

        $$
        A_v = A_{v1}A_{v2} = \left(-\frac{g_{m1}}{g_{m2}}\right)(g_{m2}R_{d2}) = -g_{m1}R_{d2}, \qquad R_i = R_{g2}\parallel R_{g3}, \qquad R_o \approx R_{d2}
        $$

<figure class="ed-figure" markdown="span">
  ![图 4-18 多级 MOSFET 放大电路：共源-共漏 CS-CD（上）与共源-共栅 CS-CG Cascode（下）](../../assets/analog/ch04/c04-18-multistage-cscd-cscg.png)
  <figcaption>图 4-18 多级 MOSFET 放大电路：共源-共漏（上，例 4.7.1）与共源-共栅 Cascode（下，例 4.7.2）原电路及小信号模型</figcaption>
</figure>

---

## 4.8 结型场效应三极管（JFET）及其放大电路

1. **结构与工作原理**：N 沟道 JFET 在 N 型半导体棒两侧扩散高掺杂 $\mathrm{P}^+$ 区作为栅极，工作时 **PN 结必须保持反向偏置**（$V_P < v_{GS} \le 0$），通过改变耗尽层宽度调制 N 沟道截面积；属于**耗尽型**器件，$v_{GS}=0$ 时沟道最宽（电流达 $I_{DSS}$），$v_{GS} \le V_P < 0$ 时完全夹断。
2. **饱和区方程与互导**：

    $$
    i_D = I_{DSS}\left(1 - \frac{v_{GS}}{V_P}\right)^2, \qquad g_m = -\frac{2I_{DSS}}{V_P}\left(1 - \frac{V_{GSQ}}{V_P}\right) = g_{m0}\left(1 - \frac{V_{GSQ}}{V_P}\right)
    $$

3. **小信号模型与分压自偏压共源放大电路**：小信号等效电路与 MOSFET 完全相同；静态求解时联立 $I_{DQ} = I_{DSS}(1-V_{GSQ}/V_P)^2$ 与 $V_{GSQ} = \dfrac{R_{g2}}{R_{g1}+R_{g2}}V_{DD} - I_{DQ}R_s$（注意检验 $V_P < V_{GSQ} \le 0$ 且 $V_{DSQ} \ge V_{GSQ} - V_P$）。

<figure class="ed-figure" markdown="span">
  ![图 4-19 JFET 小信号等效模型与分压自偏压共源放大电路](../../assets/analog/ch04/c04-19-jfet-model-amp.png)
  <figcaption>图 4-19 JFET 低频小信号模型（左）与分压自偏压 JFET 共源极放大电路及等效电路（中、右）</figcaption>
</figure>

---

## 4.9 各种场效应管特性比较（原书表 4.9.1）与使用注意

<figure class="ed-figure" markdown="span">
  ![图 4-20 原书表 4.9.1 各种场效应三极管的特性全面比较（上）](../../assets/analog/ch04/t491_p1.png)
  <figcaption>图 4-20 康华光第 7 版原书表 4.9.1：各类场效应三极管符号、特性曲线、工作区方程与互导汇总（上）</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 4-21 原书表 4.9.1 各种场效应三极管的特性全面比较（下）](../../assets/analog/ch04/t491_p2.png)
  <figcaption>图 4-21 康华光第 7 版原书表 4.9.1：各类场效应三极管特性汇总（下）</figcaption>
</figure>

!!! warning "MOSFET 与 JFET 工程使用注意事项"
    1. **衬底电位接法**：四端 MOSFET 管使用时，P 型衬底必须接电路**最低电位**，N 型衬底必须接**最高电位**（或与源极短接），确保衬底-沟道 PN 结始终反偏。
    2. **严防静电击穿**：绝缘栅 MOSFET 栅-源间不可悬空保存，焊接时电烙铁外壳应可靠接地或断电余热焊接。
    3. **JFET 严禁栅结正偏**：N 沟道 JFET 须保持 $v_{GS} \le 0$，一旦正偏将产生较大栅流失去高阻特性甚至烧毁。

---

## 常见疑难问题解答（辅导书精粹）

<figure class="ed-figure" markdown="span">
  ![图 4-22 辅导书原图：增强型 NMOS 与 PMOS 共源极放大电路工作区判别标准电路](../../assets/analog/guide/g04-01-mos-qa.png)
  <figcaption>图 4-22 辅导书原图：增强型 NMOS（左，图 4.2.1）与增强型 PMOS（右，图 4.2.2）分压偏置共源放大电路</figcaption>
</figure>

### Q1：如何严格且不出错地判别 MOSFET 的工作区（饱和 / 可变电阻 / 截止）？
在放大电路中，MOSFET **必须工作在饱和区（恒流区）**；在数字开关电路中则交替工作在截止区与可变电阻区。标准三步判别法（“先假设饱和，再反验 $V_{DS}$”）：

1. **以增强型 NMOS（图 4-22 左）为例**：已知 $R_{g1}=30\,\text{k}\Omega, R_{g2}=20\,\text{k}\Omega, R_d=20\,\text{k}\Omega, V_{DD}=5\,\text{V}, V_{TN}=1\,\text{V}, K_n=0.1\,\text{mA/V}^2$：
    - 算栅源电压：$V_{GS} = \dfrac{20}{30+20}\times 5 = 2\,\text{V} > V_{TN}$（肯定未截止）；
    - **先假设工作在饱和区**：$I_D = K_n(V_{GS}-V_{TN})^2 = 0.1\times (2-1)^2 = 0.1\,\text{mA}$，进而算漏源电压 $V_{DS} = V_{DD} - I_D R_d = 5 - 0.1\times 20 = 3\,\text{V}$；
    - **反验饱和条件**：因 $V_{DS} = 3\,\text{V} > V_{GS} - V_{TN} = 1\,\text{V}$，假设成立（确实在饱和区）！若算出 $V_{DS} < V_{GS} - V_{TN}$，则说明管子进入可变电阻区，必须改用可变电阻区方程重新求解。
2. **增强型 PMOS（图 4-22 右）特别注意符号方向**：源极接 $+V_{DD}$，$V_{GS} = V_G - V_{DD} < 0$，$V_{TP} < 0$；导通需 $V_{GS} < V_{TP}$（即 $|V_{GS}| > |V_{TP}|$），进入饱和区须满足 **$V_{DS} \le V_{GS} - V_{TP}$**（即 $|V_{DS}| \ge |V_{GS} - V_{TP}|$）。

## 经典习题与综合例题精解

<figure class="ed-figure" markdown="span">
  ![图 4-23 辅导书原图：第 4 章经典习题电路（题 4.2.1 放大判别、题 4.4.1 共源模型、图解 4.8.4 六类 FET 特性、题 4.8.8/4.8.9）](../../assets/analog/guide/g04-02-mos-ex.png)
  <figcaption>图 4-23 辅导书原图：五种电路放大判别（上，题 4.2.1）、带 $R_s$ 共源小信号模型（中左，题 4.4.1）、六类 FET 转移特性四象限总图（中右，图解 4.8.4）、自举源极输出器与 FET 恒流源内阻证明（下，题 4.8.8 & 4.8.9）</figcaption>
</figure>

??? example "题 4.2.1 & 4.2.2：MOSFET 放大电路“能否正常放大”逐一诊断 + 端点电压判工作区"
    **题目 A（题 4.2.1，图 4-23 上）**：判断 (a)–(e) 五个 MOSFET 电路能否实现正常交流放大，不能则说明原因。

    **解答 A**：

    - **(a) 不能**：输入端隔直电容 $C_{b1}$ 把直流偏置电源 $V_{GG}$ 隔断在栅极之外，增强型 NMOS 静态 $V_{GS}=0 < V_{TN}$ 处于截止区！
    - **(b) 能**：P 沟道增强型 MOSFET，源极接 $+V_{DD}$，$R_1, R_2$ 分压使 $V_G < V_{DD}$（即 $V_{GS}<0$），漏极经 $R_d$ 接地（$V_{DS}<0$），交直流均畅通。
    - **(c) 不能**：N 沟道增强型 MOSFET 栅极无直流偏置通路（悬空），无法建立静态工作点。
    - **(d) 能**：N 沟道增强型，$V_{GG}$ 直接提供正向栅偏压，且交流信号 $v_i$ 与 $V_{GG}$ 串联直接施加于栅-源间，可正常放大。
    - **(e) 不能**：N 沟道增强型管栅极经 $R_g$ 接地，静态 $V_{GS}=0 < V_{TN}$，无开启电压而截止（若换为耗尽型 NMOS 或 JFET 才可在 $V_{GS}=0$ 工作！）。

    **题目 B（题 4.2.2）**：已知各 MOSFET 端点电压，速判工作区：（1）$V_{DS}=3, V_{GS}=2, V_{TN}=1$；（2）$V_{DS}=1, V_{GS}=2, V_{TN}=1$；（3）$V_{DS}=3, V_{GS}=1, V_{TN}=1.5$；（4）耗尽型 NMOS：$V_{DS}=3, V_{GS}=-1, V_{PN}=-2$；（5）PMOS：$V_{DS}=-3, V_{GS}=-2, V_{TP}=-1$。

    **解答 B**：（1）$V_{DS}=3 > 2-1=1 \Rightarrow$ **饱和区**；（2）$V_{DS}=1 = 2-1 \Rightarrow$ **预夹断临界点**；（3）$V_{GS}=1 < 1.5 \Rightarrow$ **截止区**；（4）耗尽型 $V_{GS}=-1 > V_{PN}=-2$ 且 $V_{DS}=3 > -1-(-2)=1 \Rightarrow$ **饱和区**；（5）PMOS $|V_{GS}|=2 > 1$ 且 $|V_{DS}|=3 > 2-1=1 \Rightarrow$ **饱和区**。

??? example "题 4.4.1：带源极电阻 $R_s$ 的共源放大电路完整小信号分析"
    **题目**：如图 4-23（中左，图题 4.4.1），已知 $R_d = 10\,\text{k}\Omega,\; R_{si} = R_s = 0.5\,\text{k}\Omega,\; R_{g1}=165\,\text{k}\Omega,\; R_{g2}=35\,\text{k}\Omega,\; V_{TN}=0.8\,\text{V},\; K_n=1\,\text{mA/V}^2,\; r_{ds}=\infty$，测得 $V_{GSQ}=1.5\,\text{V}$。求 $A_v, A_{vs}, R_i, R_o$。

    **解答**：

    1. 算跨导：$g_m = 2K_n(V_{GSQ}-V_{TN}) = 2\times 1\times (1.5 - 0.8) = \mathbf{1.4\,\text{mS}}$；
    2. 画小信号模型（图题 4.4.1b）：输入电阻 $R_i = R_{g1}\parallel R_{g2} = 165\parallel 35 \approx \mathbf{28.9\,\text{k}\Omega}$；输出电阻 $R_o = R_d = \mathbf{10\,\text{k}\Omega}$；
    3. 电压增益（注意 $R_s$ 无旁路电容形成电流串联负反馈）：

        $$
        A_v = \frac{v_o}{v_i} = \frac{-g_m R_d}{1 + g_m R_s} = \frac{-1.4\times 10}{1 + 1.4\times 0.5} = \frac{-14}{1.7} \approx \mathbf{-8.24}
        $$

    4. 源电压增益：$A_{vs} = \dfrac{R_i}{R_{si} + R_i}A_v = \dfrac{28.9}{0.5 + 28.9}\times (-8.24) \approx \mathbf{-8.10}$。

??? example "题 4.5.1：源极跟随器（CD）静态工作点二次方程“剔除伪根”与动态参数"
    **题目**：分压偏置 NMOS 源极跟随器中，$V_{DD}=12\,\text{V},\; R_{g1}=150\,\text{k}\Omega,\; R_{g2}=450\,\text{k}\Omega$（分压得 $V_G = 9\,\text{V}$），$R_s = 1\,\text{k}\Omega,\; K_n=2\,\text{mA/V}^2,\; V_{TN}=1.5\,\text{V},\; r_{ds}\to\infty$。求静态工作点 $Q$ 与 $A_v, R_i, R_o$。

    **解答**：

    1. **联立直流方程**：$V_{GSQ} = V_G - I_{DQ}R_s = 9 - I_{DQ}$（单位：$\text{V},\,\text{mA}$），代入饱和方程 $I_{DQ} = 2(9 - I_{DQ} - 1.5)^2$：

        $$
        2I_{DQ}^2 - 31 I_{DQ} + 112.5 = 0 \implies I_{DQ} = \frac{31 \pm \sqrt{961 - 900}}{4} \approx \frac{31 \pm 7.8}{4}
        $$

        得两根 $9.7\,\text{mA}$ 与 $5.8\,\text{mA}$。**检验物理合法性**：若 $I_{DQ}=9.7\,\text{mA}$，则 $V_{GSQ} = 9 - 9.7 = -0.7\,\text{V} < V_{TN}$（管子早已截止，必为伪根！）；取 **$I_{DQ} = 5.8\,\text{mA}$**，此时 $V_{GSQ} = 3.2\,\text{V} > 1.5\,\text{V}$，$V_{DSQ} = 12 - 5.8 = 6.2\,\text{V} > 3.2 - 1.5$（饱和区成立！）。

    2. **动态指标**：$g_m = 2\times 2\times (3.2 - 1.5) = 6.8\,\text{mS}$，$R_i = 150\parallel 450 = 112.5\,\text{k}\Omega$：

        $$
        A_v = \frac{g_m R_s}{1 + g_m R_s} = \frac{6.8\times 1}{1 + 6.8\times 1} \approx \mathbf{0.872}, \qquad R_o = R_s \parallel \frac{1}{g_m} = 1000 \parallel 147 \approx \mathbf{128\,\Omega}
        $$

??? example "题 4.8.8：高输入电阻自举（分压隔离）JFET 源极输出器"
    **题目**：如图 4-23（左下，图题 4.8.8），已知工作点互导 $g_m = 0.9\,\text{mS}$，$R_{g1}=300\,\text{k}\Omega,\; R_{g2}=100\,\text{k}\Omega,\; R_{g3}=2\,\text{M}\Omega,\; R_s=12\,\text{k}\Omega$。求 $A_v, R_i, R_o$。

    **解答**：利用栅极高阻电阻 $R_{g3}=2\,\text{M}\Omega$ 将分压点与交流输入端隔离（直流时 $I_G=0$ 不影响偏置，交流时 $R_{g3}$ 直接与 $R_{g1}\parallel R_{g2}$ 串联抬高输入电阻！）：

    $$
    A_v = \frac{g_m R_s}{1 + g_m R_s} = \frac{0.9\times 12}{1 + 0.9\times 12} \approx \mathbf{0.92}
    $$

    $$
    R_i = R_{g3} + (R_{g1}\parallel R_{g2}) = 2000 + 75 = \mathbf{2.075\,\text{M}\Omega}, \qquad R_o = R_s \parallel \frac{1}{g_m} = \frac{1}{\frac{1}{12} + 0.9} \approx \mathbf{1.02\,\text{k}\Omega}
    $$

??? example "题 4.8.9：FET 恒流源输出电阻 $r_{AB} = R_s + (1 + g_m R_s)r_{ds}$ 严格证明（必考证明题）"
    **题目**：如图 4-23（右下，图题 4.8.9），栅极接固定参考点 $B$、源极串反馈电阻 $R_s$，已知管子参数 $g_m, r_{ds}$ 且 $\mu = g_m r_{ds}$。试证明从 $A, B$ 两端看入的小信号等效电阻 $r_{AB} = R_s + (1 + g_m R_s)r_{ds}$。

    **解答**：画出图解 4.8.9 所示的戴维宁形式小信号等效电路（受控电压源 $\mu\dot{V}_{gs}$ 与 $r_{ds}$ 串联），在 $A, B$ 间外加测试电压 $\dot{V}_T$、流出电流 $\dot{I}_T$：

    1. 源极电压 $\dot{V}_s = \dot{I}_T R_s$，而栅极直连 $B$ 点（$\dot{V}_g = 0$），故栅源微变电压 **$\dot{V}_{gs} = \dot{V}_g - \dot{V}_s = -\dot{I}_T R_s$**；
    2. 对输出回路列 KVL（注意受控源极性上负下正，即 $\dot{V}_T = \dot{I}_T r_{ds} - \mu\dot{V}_{gs} + \dot{I}_T R_s$）：

        $$
        \dot{V}_T = \dot{I}_T r_{ds} - \mu(-\dot{I}_T R_s) + \dot{I}_T R_s = \dot{I}_T\bigl[r_{ds} + (1 + \mu)R_s\bigr]
        $$

    3. 代入 $\mu = g_m r_{ds}$ 整理立得：

        $$
        r_{AB} = \frac{\dot{V}_T}{\dot{I}_T} = R_s + (1 + g_m R_s)r_{ds} \qquad \text{（证毕！）}
        $$

    > **工程洞察**：源极串联 $R_s$ 使恒流源内阻暴增约 $(1 + g_m R_s)$ 倍，这正是第 7 章威尔逊/带射极电阻微电流源提高输出电阻的核心原理！

---

## 本章核心公式速查

| 物理量 / 指标 | 核心公式 | 适用条件 / 备注 |
| :--- | :--- | :--- |
| **饱和区大信号电流** | $i_D = K_n(v_{GS}-V_{TN})^2(1+\lambda v_{DS})$ | 增强型 NMOS：$v_{GS}>V_{TN},\ v_{DS}\ge v_{GS}-V_{TN}$ |
| **可变电阻区导通电阻** | $r_{dso} = \dfrac{1}{2K_n(v_{GS}-V_{TN})}$ | 增强型 NMOS 开关导通态（$v_{DS}$ 很小） |
| **低频互导（跨导）** | $g_m = 2K_n(V_{GSQ}-V_{TN}) = 2\sqrt{K_n I_{DQ}}$ | 恒为正数，由静态工作点 $Q$ 唯一确定 |
| **低频输出电阻** | $r_{ds} \approx \dfrac{1}{\lambda I_{DQ}} = \dfrac{V_A}{I_{DQ}}$ | 沟道长度调制效应决定 |
| **带 $R_s$ 共源增益与输出电阻** | $A_v = -\dfrac{g_m R_d}{1+g_m R_s},\quad R_o' = (1+g_m R_s)r_{ds}+R_s$ | $R_s$ 无旁路电容；有 $C_s$ 时恢复 $A_v=-g_m(R_d\parallel r_{ds})$ |
| **源极跟随器（CD）** | $A_v = \dfrac{g_m(R_s\parallel r_{ds})}{1+g_m(R_s\parallel r_{ds})},\quad R_o = \dfrac{1}{g_m}\parallel R_s\parallel r_{ds}$ | 同相跟随，$R_i$ 高、$R_o$ 低 |
| **共栅极（CG）** | $A_v \approx g_m(R_d\parallel R_L),\quad R_i \approx \dfrac{1}{g_m},\quad R_o \approx R_d$ | 同相高增益、无密勒效应、高频优异 |
| **源电压增益折算** | $A_{vs} = \dfrac{v_o}{v_s} = \dfrac{R_i}{R_{si} + R_i}A_v$ | 普遍适用于一切电压放大电路 |
