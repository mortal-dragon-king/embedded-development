# 第 4 章 场效应三极管及其放大电路

!!! abstract "本章定位与核心脉络"
    康华光第 7 版将 **MOSFET 置于 BJT 之前**，契合现代集成电路与嵌入式硬件的主流趋势。本章核心脉络为“**电压控制电流器件物理（MOSFET 三工作区） $\to$ 静态工作点建立与图解失真分析 $\to$ 小信号等效模型（$g_m, r_{ds}$） $\to$ 三种单管组态（CS/CD/CG）及有源负载 $\to$ 开关与多级组合（CS-CD、Cascode） $\to$ JFET 与器件防护**”。MOSFET 是**多数载流子电压控制器件**，输入电阻极高，理解其饱和区平方律关系及小信号跨导 $g_m$ 是分析一切模拟集成电路（第 7 章）的基础。

---

## 4.1 金属-氧化物-半导体场效应三极管（MOSFET）

### 4.1.1 结构分类与导电沟道机制

<figure class="ed-figure" markdown="span">
  ![图 4-1 各类场效应三极管（增强/耗尽型 MOSFET 与 JFET）标准符号与特征对比](../../assets/analog/a04-mosfet-symbols-types.svg)
  <figcaption>图 4-1 各类场效应三极管（增强/耗尽型 MOSFET 与 JFET）标准符号与特征对比</figcaption>
</figure>

MOSFET 有栅极（$\text{G}$）、漏极（$\text{D}$）、源极（$\text{S}$）和衬底（$\text{B}$，通常与源极短接或接芯片最低/最高电位）四个电极，栅极与衬底间由极薄的 $\text{SiO}_2$ 绝缘层隔离，故直流栅极电流 $I_G \approx 0$。

- **增强型（Enhancement-mode）**：$v_{GS} = 0$ 时不存在导电沟道；需施加超过开启电压（阈值电压 $V_{TN} > 0$ 或 $V_{TP} < 0$）的栅源电压，在硅表面感生反型层形成导电沟道。
- **耗尽型（Depletion-mode）**：制造时已在绝缘层中植入离子（或在表面预掺杂），$v_{GS} = 0$ 时即存在导电沟道；施加反向栅源电压至夹断电压（如 N 沟道 $V_{TN} < 0$）时沟道才完全夹断，故 $v_{GS}$ 可正、可零、可负。

### 4.1.2 N 沟道增强型 MOSFET 的三个工作区方程

<figure class="ed-figure" markdown="span">
  ![图 4-2 N 沟道增强型 MOSFET 转移特性与输出特性曲线族](../../assets/analog/a04-mosfet-curves.svg)
  <figcaption>图 4-2 N 沟道增强型 MOSFET 转移特性与输出特性曲线族</figcaption>
</figure>

设导电参数 $K_n = \frac{1}{2}\mu_n C_{ox}\frac{W}{L}$（单位 $\text{A/V}^2$ 或 $\text{mA/V}^2$），$V_{TN} > 0$ 为开启电压，过驱动电压定义为 $V_{OV} = v_{GS} - V_{TN}$：

1. **截止区（Cutoff Region）**：$v_{GS} \le V_{TN}$

$$
i_D = 0
$$

2. **可变电阻区 / 非饱和区 / 三极管区（Triode / Linear Region）**：$v_{GS} > V_{TN}$ 且 $0 \le v_{DS} < v_{GS} - V_{TN}$

$$
i_D = K_n \left[ 2(v_{GS} - V_{TN}) v_{DS} - v_{DS}^2 \right]
$$

当 $v_{DS} \ll 2(v_{GS} - V_{TN})$（深度可变电阻区）时，$i_D \approx 2 K_n (v_{GS} - V_{TN}) v_{DS}$，漏源间呈现受 $v_{GS}$ 控制的线性导通电阻：

$$
R_{DS(on)} \approx \frac{1}{2 K_n (v_{GS} - V_{TN})}
$$

3. **饱和区 / 恒流区（Saturation Region，放大区）**：$v_{GS} > V_{TN}$ 且 $v_{DS} \ge v_{GS} - V_{TN}$

$$
i_D = K_n (v_{GS} - V_{TN})^2
$$

> **预夹断轨迹**：饱和区与可变电阻区的分界线为 $v_{DS} = v_{GS} - V_{TN}$，此时 $i_D = K_n v_{DS}^2$。线性放大电路必须偏置在**饱和区**！

### 4.1.3 P 沟道与耗尽型 MOSFET 的电压极性对比

| 器件类型 | 阈值电压符号 | 正常导通条件 | 饱和区（放大区）条件 | 饱和区电流方向与方程 |
| :--- | :--- | :--- | :--- | :--- |
| **N 沟道增强型（NMOS-E）** | $V_{TN} > 0$ | $v_{GS} > V_{TN}$ | $v_{DS} \ge v_{GS} - V_{TN}$ | 电流由 D 流向 S，$i_D = K_n(v_{GS} - V_{TN})^2$ |
| **N 沟道耗尽型（NMOS-D）** | $V_{TN} < 0$ | $v_{GS} > V_{TN}$（可正可零可负） | $v_{DS} \ge v_{GS} - V_{TN}$ | 电流由 D 流向 S，$i_D = K_n(v_{GS} - V_{TN})^2$ |
| **P 沟道增强型（PMOS-E）** | $V_{TP} < 0$ | $v_{GS} < V_{TP}$（即 $v_{SG} > \lvert V_{TP} \rvert$） | $v_{SD} \ge v_{SG} - \lvert V_{TP} \rvert$ | 电流由 S 流向 D，$i_D = K_p(v_{SG} - \lvert V_{TP} \rvert)^2$ |
| **P 沟道耗尽型（PMOS-D）** | $V_{TP} > 0$ | $v_{GS} < V_{TP}$ | $v_{SD} \ge v_{SG} + V_{TP}$ | 电流由 S 流向 D，$i_D = K_p(v_{GS} - V_{TP})^2$ |

### 4.1.4 沟道长度调制效应（$\lambda$ 与早电压 $V_A$）与主要参数

- **沟道长度调制效应**：进入饱和区后，继续增大 $v_{DS}$ 会使漏端耗尽区加宽、有效沟道长度 $L_{\text{eff}}$ 缩短，导致 $i_D$ 随 $v_{DS}$ 略有上升（输出特性曲线不再完全水平，反向延长交于横轴负半轴一点 $-V_A$，类似 BJT 的厄利效应 / Early Effect）。修正后的饱和区方程为：

$$
i_D = K_n (v_{GS} - V_{TN})^2 (1 + \lambda v_{DS})
$$

其中 $\lambda = 1 / V_A$ 为**沟道长度调制系数**（典型值 $0.005\sim 0.05\text{ V}^{-1}$，$V_A$ 为早电压），长沟道器件 $\lambda$ 更小、输出电阻更大。
- **衬底调制效应（体效应，Body Effect）**：当源极与衬底电位不等（$v_{SB} > 0$）时，NMOS 阈值电压随 $v_{SB}$ 增大而升高（$V_{TN} = V_{TN0} + \gamma(\sqrt{2\phi_F + v_{SB}} - \sqrt{2\phi_F})$），导致等效背栅跨导 $g_{mb}$ 出现。
- **主要参数**：开启/夹断电压 $V_{TN}$、导电参数 $K_n$、低频跨导 $g_m$、输出电阻 $r_{ds}$、最大漏极电流 $I_{DM}$、最大漏源击穿电压 $V_{(BR)DS}$、最大耗散功率 $P_{DM}$、极间电容 $C_{gs}, C_{gd}$。

---

## 4.2 MOSFET 基本共源极放大电路

基本共源极（Common-Source, CS）放大电路中，输入信号加在栅-源之间，输出信号从漏极取出，源极交流接地，实现**反相电压放大**。

- **核心组成**：MOSFET（提供受控电流源 $g_m v_{gs}$）、漏极电阻 $R_D$（将漏极电流变化 $\Delta i_D$ 转换为输出电压变化 $\Delta v_o = -\Delta i_D R_D$）、直流偏置网络、耦合电容 $C_1, C_2$（隔直通交）。

| 直流偏置方式 | 典型电路结构 | 稳定性与特点 |
| :--- | :--- | :--- |
| **固定栅压偏置** | 单独栅压电源 $V_{GG}$ 直接供电 | 简单，但无负反馈，器件 $V_{TN}/K_n$ 离散性会导致 $Q$ 点严重漂移 |
| **分压式源极偏置** | $R_{g1}, R_{g2}$ 分压 + 源极电阻 $R_S$（常并旁路电容 $C_S$） | $V_G = \frac{R_{g2}}{R_{g1}+R_{g2}}V_{DD}$，$V_{GS} = V_G - I_D R_S$，**直流电流负反馈**稳 $Q$ 点能力极强，分立电路最常用 |
| **漏-栅反馈偏置** | 大电阻 $R_G$ 跨接漏极与栅极 | $V_{GS} = V_{DS} = V_{DD} - I_D R_D$，保证工作在饱和区（$V_{DS} > V_{GS} - V_{TN}$） |
| **恒流源偏置** | 源极接电流镜恒流源 $I_{REF}$ | 静态电流由恒流源精准锁定，集成电路标准偏置方式 |

---

## 4.3 图解分析法

1. **直流负载线与 $Q$ 点**：直流通路满足 $V_{DS} = V_{DD} - I_D (R_D + R_S)$，在输出特性曲线族上绘出直流负载线，与 $v_{GS} = V_{GSQ}$ 对应曲线的交点即为静态工作点 $Q(V_{GSQ}, I_{DQ}, V_{DSQ})$。
2. **交流负载线**：带外接负载 $R_L$（通过耦合电容接入）且 $R_S$ 被旁路时，交流等效负载电阻 $R'_L = R_D \parallel R_L$。交流负载线过 $Q$ 点、斜率为 $-1 / R'_L$：

$$
v_{ds} = -i_d R'_L \implies i_D - I_{DQ} = -\frac{1}{R'_L}(v_{DS} - V_{DSQ})
$$

3. **工作点位置与两种非线性失真**（针对 NMOS 共源放大器）：
   - **截止失真**：$Q$ 点设置过低（靠近截止区），输入负半周时 $v_{GS} \le V_{TN}$ 管子截止，导致输出波形**正半周顶部削平**；
   - **非饱和失真（可变电阻区失真）**：$Q$ 点设置过高（靠近预夹断边界 $v_{DS} = v_{GS} - V_{TN}$），输入正半周时管子进入可变电阻区，导致输出波形**负半周底部削平**；
   - **最大不失真输出摆幅**：欲使输出对称动态范围最大，应将 $Q$ 点设在交流负载线饱和区段中点附近，最大不失真幅度受限于 $\min\left(I_{DQ} R'_L,\; V_{DSQ} - V_{DS(\text{sat})}\right)$。

---

## 4.4 小信号模型分析法

### 4.4.1 低频小信号微变等效模型

<figure class="ed-figure" markdown="span">
  ![图 4-3 NMOS 基本共源极放大电路及其低频小信号等效模型](../../assets/analog/a04-mosfet-cs-model.svg)
  <figcaption>图 4-3 NMOS 基本共源极放大电路及其低频小信号等效模型</figcaption>
</figure>

在饱和区静态工作点 $Q(V_{GSQ}, I_{DQ}, V_{DSQ})$ 附近施加微小交流信号（满足小信号线性化条件 $\lvert v_{gs} \rvert \ll 2(V_{GSQ} - V_{TN})$），MOSFET 等效为：栅-源间**开路**，漏-源间为**压控电流源 $g_m v_{gs}$ 并联输出电阻 $r_{ds}$**。

- **跨导 $g_m$**（衡量栅源电压对漏极电流的控制能力）：

$$
g_m = \left.\frac{\partial i_D}{\partial v_{GS}}\right|_Q = 2 K_n (V_{GSQ} - V_{TN}) = 2\sqrt{K_n I_{DQ}} = \frac{2 I_{DQ}}{V_{GSQ} - V_{TN}}
$$

- **漏源小信号输出电阻 $r_{ds}$**（源于沟道长度调制效应）：

$$
r_{ds} = \left(\left.\frac{\partial i_D}{\partial v_{DS}}\right|_Q\right)^{-1} = \frac{1 + \lambda V_{DSQ}}{\lambda I_{DQ}} \approx \frac{1}{\lambda I_{DQ}} = \frac{V_A}{I_{DQ}}
$$

### 4.4.2 三种典型共源极放大电路分析

<figure class="ed-figure" markdown="span">
  ![图 4-4 典型共源极放大电路：分压自偏压带 Rs 共源、二极管接法负载与恒流源有源负载](../../assets/analog/a04-mosfet-bias-loads.svg)
  <figcaption>图 4-4 典型共源极放大电路：分压自偏压带 Rs 共源、二极管接法负载与恒流源有源负载</figcaption>
</figure>

设栅极偏置网络等效输入电阻为 $R_G$（如分压偏置中 $R_G = R_{g1} \parallel R_{g2}$），信号源内阻为 $R_s$，交流负载 $R'_L = R_D \parallel R_L$：

1. **基本共源放大电路（源极交流接地）**：
   - 电压增益：$A_v = \frac{v_o}{v_i} = -g_m (r_{ds} \parallel R_D \parallel R_L)$（忽略 $r_{ds}$ 时 $A_v \approx -g_m R'_L$）；
   - 源电压增益：$A_{vs} = \frac{v_o}{v_s} = \frac{R_i}{R_s + R_i} A_v$；
   - 输入电阻：$R_i = R_G$（极高）；输出电阻：$R_o = r_{ds} \parallel R_D \approx R_D$。
2. **带未旁路源极电阻 $R_S$ 的共源放大电路**：
   - $R_S$ 引入交流串联电流负反馈，忽略 $r_{ds}$ 时：$v_i = v_{gs} + g_m v_{gs} R_S = (1 + g_m R_S) v_{gs}$，故：

$$
A_v = -\frac{g_m R'_L}{1 + g_m R_S} \xrightarrow{g_m R_S \gg 1} -\frac{R'_L}{R_S}
$$

   - 输入电阻仍为 $R_i = R_G$；计及 $r_{ds}$ 时从漏极向下看的输出电阻大幅增大：$R_{od} = r_{ds}(1 + g_m R_S) + R_S$，总输出电阻 $R_o = R_D \parallel R_{od}$；
   - 特点：牺牲一定增益，换取增益稳定性提高、允许输入动态范围扩大 $(1 + g_m R_S)$ 倍。
3. **MOS 管做有源负载的共源放大电路（集成电路核心形态）**：
   - 芯片内大阻值电阻占用面积极大且消耗直流压降，故用另一只 MOS 管取代 $R_D$：
   - **二极管接法 MOS 负载**（栅漏短接 $v_{GD} = 0$，恒工作在饱和区）：小信号等效电阻为 $r_L = \frac{1}{g_{m2}} \parallel r_{ds2} \approx \frac{1}{g_{m2}}$，故电压增益：

$$
A_v \approx -\frac{g_{m1}}{g_{m2}} = -\sqrt{\frac{K_{n1}}{K_{n2}}} = -\sqrt{\frac{(W/L)_1}{(W/L)_2}}
$$

   （仅取决于宽长比几何尺寸之比，工艺一致性与线性度极佳，但增益不大）；
   - **恒流源有源负载**（如 PMOS 电流镜负载，栅极接固定直流偏压）：小信号等效电阻为 $r_{ds2}$，获得极高开路电压增益：

$$
A_v = -g_{m1} (r_{ds1} \parallel r_{ds2})
$$

---

## 4.5 共漏极（源极跟随器）和共栅极放大电路及三种组态比较

### 4.5.1 共漏极放大电路（Common-Drain, CD / 源极跟随器）

信号由栅极输入、源极输出，漏极交流接地，源极接负载 $R'_S = R_S \parallel R_L$（忽略体效应时）：

$$
A_v = \frac{g_m (r_{ds} \parallel R'_S)}{1 + g_m (r_{ds} \parallel R'_S)} \approx \frac{g_m R'_S}{1 + g_m R'_S} < 1 \quad (\text{接近 } 1\text{，同相跟随})
$$

$$
R_i = R_G \quad (\text{极高}), \qquad R_o = R_S \parallel r_{ds} \parallel \frac{1}{g_m} \approx \frac{1}{g_m} \quad (\text{很低})
$$

> **核心用途**：阻抗变换级 / 电压缓冲器（Buffer），用于输入端减少高内阻信号源衰减，或用于输出端增强带重负载能力。

### 4.5.2 共栅极放大电路（Common-Gate, CG）

栅极交流接地，信号从源极输入、漏极输出（忽略 $r_{ds}$ 与体效应时）：

$$
A_v = +g_m R'_L \quad (\text{同相放大}), \qquad R_i = R_S \parallel \frac{1}{g_m} \approx \frac{1}{g_m} \quad (\text{很低}), \qquad R_o = R_D
$$

> **核心用途**：电流缓冲器（电流增益 $A_i \approx 1$）、高频/宽带放大（无密勒效应）、与共源级组合构成 Cascode 电路。

### 4.5.3 三种单管基本组态性能对比

<figure class="ed-figure" markdown="span">
  ![图 4-5 共漏极（源极跟随器）、共栅极及共源-共栅（Cascode）放大电路](../../assets/analog/a04-mosfet-cd-cg-cascode.svg)
  <figcaption>图 4-5 共漏极（源极跟随器）、共栅极及共源-共栅（Cascode）放大电路</figcaption>
</figure>

| 性能指标 | 共源极（CS） | 共漏极（CD / 源极跟随器） | 共栅极（CG） |
| :--- | :--- | :--- | :--- |
| **输入 / 输出端** | 栅进 / 漏出 | 栅进 / 源出 | 源进 / 漏出 |
| **电压增益 $A_v$** | $-g_m R'_L$（大，**反相**） | $\frac{g_m R'_S}{1 + g_m R'_S} \lesssim 1$（**同相**） | $+g_m R'_L$（大，**同相**） |
| **电流增益 $A_i$** | 极大 | 极大 | $\approx 1$（近似无电流放大） |
| **输入电阻 $R_i$** | 高（$R_G$） | 高（$R_G$） | **低**（$\approx 1 / g_m$） |
| **输出电阻 $R_o$** | 中～高（$R_D \parallel r_{ds}$） | **低**（$\approx 1 / g_m$） | 高（$R_D$ 或 $r_{ds}$ 增大型） |
| **高频特性** | 受密勒效应限制（较差） | 良好 | **极好**（无输入-输出密勒电容） |
| **典型定位** | 主电压放大级 | 输入缓冲 / 输出阻抗变换级 | 高频放大 / 电流缓冲 / Cascode 上管 |

---

## 4.6 MOSFET 大信号工作及开关应用

<figure class="ed-figure" markdown="span">
  ![图 4-6 CMOS 反相器开关电路与 N 沟道 JFET 自给偏压共源放大电路](../../assets/analog/a04-cmos-inv-jfet.svg)
  <figcaption>图 4-6 CMOS 反相器开关电路与 N 沟道 JFET 自给偏压共源放大电路</figcaption>
</figure>

1. **单管 NMOS 开关（电阻负载反相器）**：
   - 输入低电平 $v_I < V_{TN}$：管子工作在**截止区**（开关断开），$i_D = 0, v_O = V_{DD}$；
   - 输入高电平 $v_I = V_{DD} \gg V_{TN}$：管子深度进入**可变电阻区**（开关闭合），$v_O = V_{DS(on)} = I_D R_{DS(on)} \approx 0$；
   - 开关损耗主要发生在状态翻转瞬间（经过饱和区及对寄生电容充放电，$P_{\text{dyn}} = C_L V_{DD}^2 f$）。
2. **CMOS 反相器（互补对称 NMOS + PMOS）**：
   - 栅极相连为输入，漏极相连为输出；NMOS 源极接地，PMOS 源极接 $V_{DD}$；
   - 无论输入高电平（$V_{DD}$）还是低电平（$0$），总是一管截止、一管导通，**稳态静态电流与静态功耗几乎为零**，且输出摆幅可达满电源轨（Rail-to-Rail：$0 \sim V_{DD}$）；
   - 在电压传输特性（VTC）转折区（$v_I \approx V_{DD}/2$，当 $K_n = K_p, V_{TN} = \lvert V_{TP} \rvert$ 时对称翻转）两管同时工作于饱和区，具有极高小信号增益 $A_v = -(g_{mn} + g_{mp})(r_{dsn} \parallel r_{dsp})$。

---

## 4.7 多级放大电路

1. **常见级间耦合方式**：直接耦合（利于集成、可放大直流，但前后级静态工作点相互牵制且有零点漂移）、阻容耦合（各级 $Q$ 点独立，但不能放大直流且大电容难以集成）、变压器耦合。
2. **多级小信号计算通则**：
   - **总电压增益**：后一级的输入电阻 $R_{i,k+1}$ 就是前一级的外接交流负载 $R_{L,k}$，总增益为各级带载电压增益的乘积：

$$
A_v = A_{v1} \cdot A_{v2} \cdots A_{vn}
$$

   - **总输入/输出电阻**：$R_i = R_{i1}$，$R_o = R_{on}$（注意若前级输出电阻影响后级，计算 $R_{on}$ 时需计入前级等效源内阻）。
3. **典型两级组合**：
   - **共源-共漏（CS-CD）**：CS 提供高电压增益，CD 作为输出缓冲级降低输出电阻、隔离负载变化对前级增益的影响，实现高 $R_i$、大 $\lvert A_v \rvert$、低 $R_o$。
   - **共源-共栅（Cascode，CS-CG）**：下管 $M_1$（CS）将输入电压转为电流信号 $g_{m1} v_i$，上管 $M_2$（CG）将电流无损传送到高阻负载。
     - **两大核心优势**：① 下管交流负载仅为上管输入电阻 $1/g_{m2}$，使下管电压增益约 $-g_{m1}/g_{m2} \approx -1$，**极大削弱密勒效应、显著展宽高频带宽**；② 从上管漏极向下看的输出电阻大幅提升至：

$$
R_{o,\text{cascode}} = r_{ds2}(1 + g_{m2} r_{ds1}) + r_{ds1} \approx g_{m2} r_{ds2} r_{ds1}
$$

     配合 Cascode 有源负载可实现单级超高电压增益（量级 $\sim (g_m r_{ds})^2$）。

---

## 4.8 结型场效应三极管（JFET）及其放大电路

- **结构与原理**：通过**反偏 PN 结**耗尽层宽度改变来控制沟道截面积，天生属于**耗尽型**器件（N 沟道 $V_P < 0$，工作时要求 $V_P < v_{GS} \le 0$，防止栅-沟道 PN 结正偏烧毁）。
- **恒流区（饱和区）方程**（肖克莱平方律形式，条件 $v_{GS} > V_P$ 且 $v_{DS} \ge v_{GS} - V_P$）：

$$
i_D = I_{DSS} \left( 1 - \frac{v_{GS}}{V_P} \right)^2
$$

其中 $I_{DSS}$ 为 $v_{GS} = 0$ 时的饱和漏极电流，$V_P$ 为夹断电压（N 沟道为负值）。
- **小信号跨导**：

$$
g_m = -\frac{2 I_{DSS}}{V_P}\left(1 - \frac{V_{GSQ}}{V_P}\right) = g_{mo}\left(1 - \frac{V_{GSQ}}{V_P}\right) = \frac{2\sqrt{I_{DSS} I_{DQ}}}{\lvert V_P \rvert}
$$

- **自给偏压电路**：因 N-JFET 需要负的 $V_{GSQ}$，仅需在源极串联 $R_S$、栅极经大电阻 $R_G$ 接地，即可利用 $V_{GSQ} = -I_{DQ} R_S < 0$ 自动建立负栅压（**增强型 MOSFET 不可用简单自给偏压**，因其需要正栅压）。

---

## 4.9 各类 FET 特性比较及使用注意

| 比较维度 | 增强型 MOSFET | 耗尽型 MOSFET | JFET |
| :--- | :--- | :--- | :--- |
| **栅极绝缘机制** | $\text{SiO}_2$ 绝缘层 | $\text{SiO}_2$ 绝缘层 | 反向偏置 PN 结 |
| **直流输入电阻** | 极高（$10^{12}\sim 10^{15}\,\Omega$） | 极高（$10^{12}\sim 10^{15}\,\Omega$） | 很高（$10^8\sim 10^{10}\,\Omega$） |
| **$v_{GS} = 0$ 时状态** | 截止（无沟道） | 导通（存在预设沟道） | 导通（$i_D = I_{DSS}$） |
| **能否自给偏压** | 不能（需正向偏置） | 能 | 能（典型接法） |
| **集成度与应用** | 最高（CMOS 数字/模拟 IC 绝对主流） | 模拟开关、恒流源、特殊负载 | 低噪声模拟前端、精密差分输入级 |

- **工程使用与防护要点**：
  1. **防静电击穿（ESD 防护）**：MOSFET 栅氧化层极薄（纳米级）且输入电阻极高，微小感应静电即可产生几十伏高压永久击穿栅极！存放/焊接时需短接引脚、戴防静电手环、使用接地防静电烙铁；芯片引脚内部常集成栅-源保护二极管或 TVS。
  2. **衬底（B）电位正确连接**：NMOS 衬底必须接电路**最低电位**，PMOS 衬底必须接电路**最高电位**，严禁让源/漏与衬底间的寄生 PN 结正偏导通。
  3. **勿超安全工作区（SOA）**：严控 $V_{GS(\max)}$、$V_{(BR)DS}$、$I_{DM}$ 与 $P_{DM}$；高频大电流驱动功率 MOSFET 时需串联小阻值栅极电阻抑制寄生振荡并注意栅极电荷 $Q_g$ 驱动能力。

---

## 典型解题思路与分析步骤

1. **直流静态工作点（$Q$ 点）求解标准流程**：
   - **画直流通路**：电容开路，交流源置零，利用 $I_G = 0$ 先求出栅极直流电位 $V_G$；
   - **先假设工作在饱和区**：联立栅源回路方程 $V_{GS} = V_G - I_D R_S$ 与饱和区方程 $I_D = K_n(V_{GS} - V_{TN})^2$（JFET 用 $I_D = I_{DSS}(1 - V_{GS}/V_P)^2$），解一元二次方程得到两组根；
   - **舍去物理伪根**：NMOS 必须保留满足 $V_{GS} > V_{TN}$ 的根（另一个小于 $V_{TN}$ 的根对应抛物线左支，物理上处于截止区，无效！）；
   - **回代验证饱和区条件**：算出 $V_{DS} = V_{DD} - I_D(R_D + R_S)$，**必须检验** $V_{DS} \ge V_{GS} - V_{TN}$！若不满足，说明管子实际落入可变电阻区，需改用可变电阻区方程重新求解。
   - *速算微例*：设 $V_{DD} = 10\text{ V}, V_G = 4\text{ V}, R_S = 1\text{ k}\Omega, R_D = 3\text{ k}\Omega, V_{TN} = 1\text{ V}, K_n = 0.5\text{ mA/V}^2$。联立 $I_D = 0.5(4 - I_D - 1)^2 = 0.5(3 - I_D)^2$ 得 $I_D^2 - 8 I_D + 9 = 0$，解得 $I_D \approx 1.35\text{ mA}$ 或 $6.65\text{ mA}$；检验前者 $V_{GS} = 4 - 1.35 = 2.65\text{ V} > 1\text{ V}$（有效），后者 $V_{GS} = -2.65\text{ V} < 1\text{ V}$（舍去）；再验 $V_{DS} = 10 - 1.35 \times 4 = 4.6\text{ V} \ge V_{GS} - V_{TN} = 1.65\text{ V}$，确认工作于饱和区，继而得 $g_m = 2\sqrt{0.5 \times 1.35} \approx 1.64\text{ mS}$。
2. **交流小信号指标（$A_v, R_i, R_o$）求解标准流程**：
   - **算小信号参数**：由静态结果算 $g_m = 2\sqrt{K_n I_{DQ}}$ 及 $r_{ds} = 1/(\lambda I_{DQ})$（题未给 $\lambda$ 或 $V_A$ 时取 $r_{ds} \to \infty$）；
   - **画交流通路并替换为小信号模型**：$V_{DD}$ 交流接地，大容量耦合/旁路电容视为短路；
   - **求 $R_i$ 与 $A_v$**：由模型列写输入电压与输出电压节点方程；
   - **求 $R_o$（外加测试电源法）**：令独立输入源置零（$v_i = 0$），断开负载 $R_L$，在输出端加测试电压 $v_t$ 求电流 $i_t$，$R_o = v_t / i_t$（在 CD、带 $R_S$ 的 CS 和 Cascode 电路中严禁遗漏受控源 $g_m v_{gs}$ 的贡献）。

!!! warning "高频易错点"
    1. **解二次方程选错根**：求解 $I_D = K_n(V_{GS} - V_{TN})^2$ 必出两个正 $I_D$ 解，但其中一个对应 $V_{GS} < V_{TN}$（数学抛物线对称伪根），必须严格依据 $V_{GS} > V_{TN}$（PMOS 为 $V_{SG} > \lvert V_{TP} \rvert$）剔除！
    2. **忘了验证饱和区条件**：得出 $I_D$ 后不检查 $V_{DS} \ge V_{GS} - V_{TN}$ 就直接套 $g_m = 2\sqrt{K_n I_D}$ 算增益，若管子其实在可变电阻区，小信号放大完全失效。
    3. **混淆 $K_n$ 定义中的系数 $1/2$**：康华光第 7 版采用 $i_D = K_n(v_{GS}-V_{TN})^2$（其中 $K_n = \frac{1}{2}\mu_n C_{ox}\frac{W}{L}$），而部分英文教材（如 Razavi/Sedra）把 $k_n = \mu_n C_{ox}\frac{W}{L}$ 写在外面写作 $\frac{1}{2}k_n(v_{GS}-V_{TN})^2$。审题时务必先看清题目给的是 $K_n$ 还是 $\mu_n C_{ox}\frac{W}{L}$！
    4. **求源极跟随器 $R_o$ 时忽略受控源**：共漏极输出端加测试电压 $v_t$ 时，虽然 $v_i = 0$，但 $v_{gs} = -v_t \neq 0$，受控源贡献电流 $g_m v_t$，因此输出电阻是 $\frac{1}{g_m} \parallel R_S \parallel r_{ds}$，而非单纯的 $R_S$。
    5. **把“饱和区”与 BJT 的“饱和区”混淆**：MOSFET 的**饱和区（恒流区）**对应 BJT 的**放大区**；MOSFET 的**可变电阻区**对应 BJT 的**饱和区**！跨章复习时切勿张冠李戴。

---

## 本章核心公式速查

| 公式名称 | 数学表达式 | 适用条件与备注 |
| :--- | :--- | :--- |
| NMOS 饱和区方程（含 $\lambda$） | $i_D = K_n(v_{GS} - V_{TN})^2(1 + \lambda v_{DS})$ | $v_{GS} > V_{TN}$ 且 $v_{DS} \ge v_{GS} - V_{TN}$，$K_n = \frac{1}{2}\mu_n C_{ox}\frac{W}{L}$ |
| NMOS 可变电阻区方程 | $i_D = K_n\left[2(v_{GS} - V_{TN})v_{DS} - v_{DS}^2\right]$ | $v_{GS} > V_{TN}$ 且 $0 \le v_{DS} < v_{GS} - V_{TN}$ |
| MOSFET 小信号跨导 | $g_m = 2 K_n(V_{GSQ} - V_{TN}) = 2\sqrt{K_n I_{DQ}} = \frac{2 I_{DQ}}{V_{GSQ} - V_{TN}}$ | 饱和区静态工作点 $Q$ 处微变参数 |
| MOSFET 小信号输出电阻 | $r_{ds} \approx \frac{1}{\lambda I_{DQ}} = \frac{V_A}{I_{DQ}}$ | 沟道长度调制效应引起，长沟道时 $r_{ds}$ 更大 |
| 基本共源增益 | $A_v = -g_m (r_{ds} \parallel R_D \parallel R_L)$ | 源极交流接地 |
| 带 $R_S$ 共源增益 | $A_v \approx -\frac{g_m R'_L}{1 + g_m R_S}$ | $R_S$ 未旁路，忽略 $r_{ds}$ |
| 共漏（源极跟随器）指标 | $A_v \approx \frac{g_m R'_S}{1 + g_m R'_S}, \quad R_o \approx \frac{1}{g_m} \parallel R_S$ | 同相缓冲，高阻输入、低阻输出 |
| 共栅极指标 | $A_v \approx +g_m R'_L, \quad R_i \approx \frac{1}{g_m} \parallel R_S$ | 同相放大，低阻输入、宽频带 |
| Cascode 输出电阻 | $R_{o,\text{cascode}} \approx g_{m2} r_{ds2} r_{ds1}$ | 上管 $M_2$ 漏极向下看，极大提升单级增益上限 |
| JFET 饱和区与跨导 | $i_D = I_{DSS}\left(1 - \frac{v_{GS}}{V_P}\right)^2, \quad g_m = \frac{2\sqrt{I_{DSS} I_{DQ}}}{\lvert V_P \rvert}$ | $v_{GS} > V_P$ 且 $v_{DS} \ge v_{GS} - V_P$（N 沟道 $V_P < 0$） |
