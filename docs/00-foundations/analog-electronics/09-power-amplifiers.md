# 第9章 功率放大电路

!!! abstract "本章定位与核心脉络"
    前序各章主要讨论工作于小信号线性区的电压放大电路，核心指标是增益、带宽与输入/输出电阻；而功率放大电路（简称功放）位于多级放大系统的末级，直接驱动扬声器、执行电机或天线等低阻负载，工作于**大信号非线性/极限摆幅状态**。本章围绕“**高输出功率 $P_o$、高转换效率 $\eta$、低非线性失真与器件热安全**”四大矛盾展开：从低效的甲类射极输出器出发，推导乙类双电源互补对称（OCL）的定量极限，再通过甲乙类偏置与单电源 OTL 解决交越失真与供电约束，进而过渡到开关型丁类（D 类）功放、功率半导体器件及集成功放应用。

---

## 9.1 功率放大电路的一般问题

### 1. 功放的特点与主要指标

- **大信号工作**：输出电压与输出电流摆幅均接近电源电压和器件极限，无法套用小信号微变等效电路，工程上常采用**图解法**与**分段线性近似法**分析。
- **三大核心指标**：
    1. **最大不失真输出功率 $P_{om}$**：在规定非线性失真限度内，负载 $R_L$ 上可获得的最大平均交流功率 $P_o = V_o I_o = \frac{V_{om}^2}{2R_L}$。
    2. **功率转换效率 $\eta$**：负载获得的交流输出功率与直流电源供给的平均功率 $P_V$ 之比：

        $$
        \eta = \frac{P_o}{P_V} \times 100\%
        $$

    3. **功放管的管耗 $P_T$ 与安全工作**：电源供给能量中未转化为负载有用功率的部分主要消耗在功放管上（$P_T = P_V - P_o$），必须确保器件不超过 $BV_{CEO}$、$I_{CM}$、$P_{CM}$ 与最高结温 $T_{JM}$。

### 2. 功放的分类与对比（按静态工作点与导通角）

<figure class="ed-figure" markdown="span">
  ![图 9-1 甲类、乙类、甲乙类、丙类四种功放工作状态的导通角与特性曲线工作点波形](../../assets/analog/ch09/c09-03-four-classes-conduction.png)
  <figcaption>图 9-1 甲类（$360^\circ$）、乙类（$180^\circ$）、甲乙类（$>180^\circ$）、丙类（$<180^\circ$）工作点与集电极电流波形对比（武理 PPT）</figcaption>
</figure>

| 类型 | 导通角 $\theta$（单管） | 静态电流 $I_{CQ}$ | 理论最高效率 $\eta_{\max}$ | 失真特点与典型应用 |
| :--- | :--- | :--- | :--- | :--- |
| **甲类（A 类）** | $360^\circ$（全周期导通） | 大（与最大负载电流同量级） | 阻容/直接耦合 $25\%$；变压器耦合 $50\%$ | 线性度最好、无交越失真，但空载管耗最大；用于小功率 Hi-Fi 或前置级 |
| **乙类（B 类）** | $180^\circ$（半周期导通） | $0$ | $\frac{\pi}{4} \approx 78.5\%$ | 效率高、静态功耗为零，但存在明显**交越失真**；需两管推挽互补 |
| **甲乙类（AB 类）** | 略大于 $180^\circ$ | 微小（微导通偏置） | 略低于 $78.5\%$ | 兼顾高效率与低失真，消除交越失真；**模拟音频功放绝对主流** |
| **丙类（C 类）** | 小于 $180^\circ$ | $0$（反偏） | $> 78.5\%$ | 脉冲电流失真严重，必须配 LC 谐振回路选频；用于高频射频功放 |
| **丁类（D 类）** | 开关状态（PWM） | 极小（仅开关损耗） | 理想 $100\%$，实际 $85\%\sim 95\%$ | 管耗极低、体积小，需低通滤波器与 EMI 抑制；用于便携/大功率音频与电机驱动 |

---

## 9.2 射极输出器——甲类放大的实例

射极输出器（共集电极电路）具有高输入电阻、低输出电阻（带载能力强）及电压增益 $A_v \approx 1$ 的特点，常作为输出缓冲级。考虑双电源 $\pm V_{CC}$、恒流源 $I_Q$ 偏置的甲类射极输出器直接驱动负载 $R_L$：

1. **最大不失真摆幅条件**：
    - 正半周受饱和压降限制：$v_{o\max} \le V_{CC} - V_{CES}$。
    - 负半周当输出降至最低点 $-V_{om}$ 时，负载需由恒流源 $I_Q$ 提供回流电流，为防止功放管截止，静态偏置电流必须满足 $I_Q \ge \frac{V_{om}}{R_L}$。
2. **功率与效率极限**：
    - 理想取临界条件 $V_{om} = V_{CC}$（忽略 $V_{CES}$）且 $I_Q = \frac{V_{CC}}{R_L}$：
    - 最大输出功率：$P_{om} = \frac{V_{CC}^2}{2R_L}$
    - 双电源总直流供给功率：$P_V = V_{CC} I_Q + V_{CC} I_Q = 2V_{CC}I_Q = \frac{2V_{CC}^2}{R_L}$
    - 理想最高效率：

        $$
        \eta_{\max} = \frac{P_{om}}{P_V} = \frac{V_{CC}^2 / (2R_L)}{2V_{CC}^2 / R_L} = 25\%
        $$

3. **致命缺陷**：无信号输入（$v_i = 0$）时，电路仍消耗全部直流功率 $P_V = 2V_{CC}I_Q$，全部转化为晶体管热耗（**空载时管耗最大**），因此大功率输出级不宜采用甲类工作方式。若用发射极电阻 $R_E$ 代替恒流源并经电容耦合负载 $R_L$，因 $R_E$ 分流，实际效率将进一步低于 $25\%$。

---

## 9.3 乙类双电源互补对称功率放大电路（OCL）

### 1. 电路结构与工作原理

OCL（Output Capacitor-Less，无输出电容）电路由一对特性对称的 NPN 管（$T_1$）与 PNP 管（$T_2$）组成互补射极输出器，采用正负对称双电源 $\pm V_{CC}$ 供电，两管发射极直接相连后接负载 $R_L$。

- **静态（$v_i = 0$）**：两管基射电压均为 $0$，$T_1$、$T_2$ 均截止，$I_{CQ1} = I_{CQ2} = 0$，静态输出电位 $V_{OQ} = 0$，静态功耗为零。
- **动态（正弦输入 $v_i$）**：正半周 $T_1$ 导通、$T_2$ 截止，电流由 $+V_{CC}$ 经 $T_1$ 流入 $R_L$；负半周 $T_2$ 导通、$T_1$ 截止，电流由地经 $R_L$ 和 $T_2$ 流入 $-V_{CC}$。两管各导通半周，在负载上合成为完整正弦波 $v_o = V_{om}\sin\omega t$。

### 2. 定量分析计算（核心推导与功率曲线）

<figure class="ed-figure" markdown="span">
  ![图 9-2 乙类 OCL 双向电流路径与波形（左）及归一化电源功率 PV、输出功率 Po、单管管耗 PT1 曲线（右）](../../assets/analog/ch09/c09-04-ocl-wave-power-curves.png)
  <figcaption>图 9-2 乙类 OCL 双向跟随工作原理（左）及 $P_V, P_o, P_{T1}$ 随 $V_{om}/V_{CC}$ 变化曲线（最大管耗在 $V_{om}\approx 0.64V_{CC}$ 处达 $0.2P_{om}$，武理 PPT）</figcaption>
</figure>

设忽略死区电压，输出正弦电压 $v_o = V_{om}\sin\omega t$，负载电流 $i_o = \dfrac{V_{om}}{R_L}\sin\omega t$（幅值 $I_{om} = \dfrac{V_{om}}{R_L}$），严格按康华光第 7 版 §9.3.2 逐项定积分推导：

1. **输出功率 $P_o$ 与最大输出功率 $P_{om}$**：

    $$
    P_o = \frac{1}{2\pi}\int_0^{2\pi} v_o i_o\,\mathrm{d}(\omega t) = \frac{1}{2\pi}\int_0^{2\pi}\frac{V_{om}^2}{R_L}\sin^2(\omega t)\,\mathrm{d}(\omega t) = \frac{V_{om}^2}{2\pi R_L}\int_0^{2\pi}\frac{1-\cos(2\omega t)}{2}\,\mathrm{d}(\omega t) = \frac{V_{om}^2}{2R_L}
    $$

    当 $V_{om} = V_{CC} - V_{CES}$ 时获最大不失真输出功率：

    $$
    P_{om} = \frac{(V_{CC} - V_{CES})^2}{2R_L} \approx \frac{V_{CC}^2}{2R_L}
    $$

2. **双电源供给的平均直流功率 $P_V$**：
    正半周（$0 \le \omega t \le \pi$）$+V_{CC}$ 经 $T_1$ 提供半波正弦电流 $i_{C1} = \dfrac{V_{om}}{R_L}\sin\omega t$，负半周截止；$-V_{CC}$ 对称在负半周提供相同电流。故单路电源一个周期内的平均电流为：

    $$
    I_{V1} = \frac{1}{2\pi}\int_0^{\pi} i_{C1}\,\mathrm{d}(\omega t) = \frac{V_{om}}{2\pi R_L}\Big[-\cos(\omega t)\Big]_0^{\pi} = \frac{V_{om}}{\pi R_L}
    $$

    两路对称电源供给的总平均直流功率为：

    $$
    P_V = 2 V_{CC} I_{V1} = \frac{2 V_{CC} V_{om}}{\pi R_L}
    $$

3. **转换效率 $\eta$**：

    $$
    \eta = \frac{P_o}{P_V} = \frac{V_{om}^2 / (2R_L)}{2 V_{CC} V_{om} / (\pi R_L)} = \frac{\pi}{4}\frac{V_{om}}{V_{CC}}
    $$

    当达到最大不失真输出 $V_{om} = V_{CC} - V_{CES}$ 时，最高效率 $\eta_{\max} = \dfrac{\pi}{4}\dfrac{V_{CC}-V_{CES}}{V_{CC}}$；理想极限（$V_{CES}=0$）为：

    $$
    \eta_{\max} = \frac{\pi}{4} \approx 78.5\%
    $$

4. **单管管耗 $P_{T1}$ 与最大管耗 $P_{T1\max}$（定积分与极值严格推导）**：
    在正半周 $T_1$ 导通期间，管压降 $v_{CE1} = V_{CC} - v_o = V_{CC} - V_{om}\sin\omega t$，集电极电流 $i_{C1} = \dfrac{V_{om}}{R_L}\sin\omega t$（负半周 $i_{C1}=0$），故单管平均管耗为：

    $$
    \begin{aligned}
    P_{T1} &= \frac{1}{2\pi}\int_0^{\pi} v_{CE1} i_{C1}\,\mathrm{d}(\omega t) = \frac{1}{2\pi}\int_0^{\pi} (V_{CC} - V_{om}\sin\omega t)\frac{V_{om}}{R_L}\sin\omega t\,\mathrm{d}(\omega t) \\
    &= \frac{V_{CC}V_{om}}{2\pi R_L}\int_0^{\pi}\sin(\omega t)\,\mathrm{d}(\omega t) - \frac{V_{om}^2}{2\pi R_L}\int_0^{\pi}\sin^2(\omega t)\,\mathrm{d}(\omega t) \\
    &= \frac{V_{CC} V_{om}}{\pi R_L} - \frac{V_{om}^2}{4 R_L} = \frac{1}{2}(P_V - P_o)
    \end{aligned}
    $$

    同理两管总管耗 $P_T = 2P_{T1} = P_V - P_o = \dfrac{2V_{CC}V_{om}}{\pi R_L} - \dfrac{V_{om}^2}{2R_L}$。对 $P_{T1}$ 关于 $V_{om}$ 求导并令导数为零：

    $$
    \frac{\mathrm{d}P_{T1}}{\mathrm{d}V_{om}} = \frac{V_{CC}}{\pi R_L} - \frac{V_{om}}{2 R_L} = 0 \;\Longrightarrow\; V_{om} = \frac{2}{\pi} V_{CC} \approx 0.637 V_{CC}
    $$

    （二阶导数 $-\dfrac{1}{2R_L} < 0$，确为极大值！）代回 $P_{T1}$ 与 $\eta$，得**单管最大管耗**、**两管最大总管耗**及该点效率：

    $$
    P_{T1\max} = \frac{V_{CC}\left(\frac{2}{\pi}V_{CC}\right)}{\pi R_L} - \frac{\left(\frac{2}{\pi}V_{CC}\right)^2}{4 R_L} = \frac{V_{CC}^2}{\pi^2 R_L} = \frac{2}{\pi^2} P_{om} \approx 0.2 P_{om}, \qquad P_{T\max} = 2 P_{T1\max} \approx 0.4 P_{om}
    $$

    $$
    \eta\Big|_{V_{om}=\frac{2}{\pi}V_{CC}} = \frac{\pi}{4}\cdot\frac{2}{\pi} = 50\%
    $$

   > 关键物理结论：乙类 OCL 的最大管耗**并非出现在满功率输出时**（满功率时单管管耗仅约 $0.137 P_{om}$），而是出现在输出幅值约为 $0.637V_{CC}$（对应效率 $\eta = 50\%$）的中等激励状态下。

### 3. 功放管选型三指标

为保证功放管在全动态范围内安全工作，选取 $T_1$、$T_2$ 必须同时满足：

- **耐压指标**：当一管饱和导通（$v_o \approx \pm V_{CC}$）时，另一截止管承受的 $v_{CE}$ 接近两倍电源电压，故要求：

    $$
    BV_{CEO} > 2 V_{CC}
    $$

- **最大电流指标**：导通峰值电流决定 $I_{CM}$：

    $$
    I_{CM} > \frac{V_{CC} - V_{CES}}{R_L} \approx \frac{V_{CC}}{R_L}
    $$

- **最大管耗指标**：单管须承受最恶劣激励点（$V_{om} = \frac{2}{\pi}V_{CC}$）的耗散功率：

    $$
    P_{CM} > P_{T1\max} = \frac{V_{CC}^2}{\pi^2 R_L} \approx 0.2 P_{om}
    $$

### 4. 交越失真与 MOSFET 互补对称 OCL

<figure class="ed-figure" markdown="span">
  ![图 9-3 纯乙类互补对称电路的死区电压与输出交越失真波形](../../assets/analog/ch09/c09-05-crossover-distortion.png)
  <figcaption>图 9-3 纯乙类互补对称功放在输入信号过零死区产生的交越失真波形及成因（武理 PPT）</figcaption>
</figure>

- **交越失真（Crossover Distortion）**：实际 BJT 发射结存在开启（死区）电压 $V_{BE(\text{on})} \approx 0.5\sim 0.7\text{ V}$。当输入信号过零附近满足 $\lvert v_i \rvert < V_{BE(\text{on})}$ 时，$T_1$ 和 $T_2$ 均处于截止状态，输出波形在过零处出现“平坦死区”。信号幅值越小，交越失真占比越严重。
- **MOSFET OCL**：将 NPN/PNP 替换为增强型 NMOS/PMOS 构成互补源极跟随器。优点是栅极驱动几乎无直流电流、无二次击穿、导通电阻具正温度系数（易于并联均流且不易热奔）；缺点是开启电压 $\lvert V_{TN} \rvert, \lvert V_{TP} \rvert$（常达 $2\sim 4\text{ V}$）远大于 BJT，纯乙类时交越失真更严重且最大输出摆幅损失 $\lvert V_{GS(\text{on})} \rvert$，实际均需偏置为甲乙类。

---

## 9.4 甲乙类互补对称功率放大电路

### 1. 消除交越失真的偏置技术（双电源甲乙类 OCL）

<figure class="ed-figure" markdown="span">
  ![图 9-2 甲类射极输出功放与甲乙类双电源互补对称 OCL 功放（二极管偏置与 VBE 倍增偏置）](../../assets/analog/ch09/c09-01-classa-classab-ocl.png)
  <figcaption>图 9-2 甲类射极输出器功放（左）与甲乙类双电源 OCL 功放：二极管偏置（中）与 $V_{BE}$ 倍增偏置（右）</figcaption>
</figure>

核心思想：在两管基极之间引入适当静态直流偏压 $V_{BB}$，使静态时两管均处于**微导通**状态（$V_{BEQ1} \approx V_{BE(\text{on})}$，$I_{CQ}$ 仅数毫安至数十毫安），导通角略大于 $180^\circ$，信号过零时两管平滑交接。

- **二极管串联偏置**：在 $T_1, T_2$ 基极间串联两只正向导通二极管 $D_1, D_2$（由恒流源或电阻供电），提供 $V_{BB} = V_{D1} + V_{D2} \approx 1.4\text{ V}$。
    - **动态通路**：正向二极管动态电阻 $r_d$ 很小，交流信号可几乎无衰减地同时耦合到两管基极。
    - **温度补偿**：温度升高时，$V_{BE}$ 具有负温度系数（约 $-2\text{ mV}/^\circ\text{C}$），若无补偿会导致 $I_{CQ}$ 急剧增大引发热失控；二极管正向压降 $V_D$ 同样呈负温度系数，可抵消 $V_{BE}$ 漂移。
- **$V_{BE}$ 倍增电路（电容/晶体管偏置）推导**：当末级采用达林顿复合管（需 $4V_{BE}$ 偏压）或需精确微调静态电流时，采用一管 $T_3$ 配分压电阻 $R_1, R_2$ 构成 $V_{BE}$ 倍增电路。流过 $R_2$ 的电流为 $I_{R2} = \dfrac{V_{BE3}}{R_2}$；只要满足 $I_{R2} \gg I_{B3}$，流过 $R_1$ 的电流 $I_{R1} = I_{R2} + I_{B3} \approx I_{R2}$，于是 $T_3$ 集-射极两端直流压降为：

    $$
    V_{CE3} = V_{R1} + V_{R2} = I_{R1} R_1 + V_{BE3} \approx \frac{V_{BE3}}{R_2} R_1 + V_{BE3} = \left(1 + \frac{R_1}{R_2}\right) V_{BE3}
    $$

    调节 $R_1/R_2$ 可连续设定偏压；将 $T_3$ 与功率管紧密安装在同一散热片上即可实现精准热跟踪。

- **复合管（达林顿管）与运放深度负反馈**：
    - 大功率 BJT 的电流放大系数 $\beta$ 通常很小（仅 $15\sim 50$），常将小功率驱动管 $T_1$ 与大功率输出管 $T_2$ 组成**复合管**，等效电流放大系数 $\beta_{\text{eq}} \approx \beta_1 \beta_2$，大幅减轻前级驱动负担。
    - **复合管极性判定口诀**：**复合管的等效类型由前级驱动管 $T_1$ 的类型决定**（例如 NPN 驱动 NPN 为等效 NPN，PNP 驱动 NPN 为等效 PNP 准互补结构）。注意全 NPN 准互补结构可解决大功率 PNP 管难以与 NPN 完全配对的工艺难题。
    - 前级常用集成运放驱动甲乙类推挽输出级，并从输出端引出电压串联负反馈至运放反相输入端，既利用运放高开环增益深度压缩残留交越失真，又大幅降低输出电阻。

### 2. 单电源甲乙类互补对称电路（OTL）

<figure class="ed-figure" markdown="span">
  ![图 9-3 单电源 OTL、桥式推挽 BTL 与丁类（D 类）PWM 开关功放完整原理图](../../assets/analog/ch09/c09-02-otl-btl-classd.png)
  <figcaption>图 9-3 单电源甲乙类 OTL 功放（左）、四管桥式推挽 BTL 功放（中）与丁类（D 类）PWM 开关功放（右）</figcaption>
</figure>

OTL（Output Transformer-Less，无输出变压器）仅用单电源 $+V_{CC}$ 供电，在互补射极中点 $K$ 与负载 $R_L$ 之间串联大容量电解电容 $C_o$。

- **工作原理**：
    - 静态时调节偏置使中点电位 $V_K = \frac{1}{2}V_{CC}$，电容 $C_o$ 充电至稳态电压 $V_{Co} = \frac{1}{2}V_{CC}$。
    - 输入正半周：$T_1$ 导通，$+V_{CC}$ 经 $T_1$ 向 $R_L$ 供电并对 $C_o$ 补充电荷。
    - 输入负半周：$T_2$ 导通，大电容 $C_o$ 作为“等效 $\frac{1}{2}V_{CC}$ 直流电源”经 $T_2$ 向 $R_L$ 放电（只要时间常数 $R_L C_o \gg T_{\max}$，放电期间 $V_{Co}$ 基本恒定）。
- **公式映射规律严格推导**：单电源 OTL 仅在输入**正半周**（$0 \le \omega t \le \pi$）由电源 $+V_{CC}$ 经 $T_1$ 向负载供电并对 $C_o$ 充电（负半周电源不供电，改由 $C_o$ 经 $T_2$ 放电），故电源 $+V_{CC}$ 的周期平均电流为半波正弦平均值 $I_V = \dfrac{1}{2\pi}\int_0^{\pi}\dfrac{V_{om}}{R_L}\sin(\omega t)\,\mathrm{d}(\omega t) = \dfrac{V_{om}}{\pi R_L}$，于是电源平均供给功率为：

    $$
    P_V = V_{CC} I_V = \frac{V_{CC} V_{om}}{\pi R_L} = \frac{2\left(\dfrac{1}{2}V_{CC}\right)V_{om}}{\pi R_L}
    $$

    恰好与把双电源 OCL 中的 $V_{CC}$ 替换为有效电源 $V_{\text{eff}} = \dfrac{1}{2}V_{CC}$ 完全等价！因此所有定量关系均可直接映射：
    - $P_{om} = \dfrac{(\frac{1}{2}V_{CC} - V_{CES})^2}{2R_L} \approx \dfrac{V_{CC}^2}{8R_L}$
    - $P_{T1\max} = \dfrac{V_{CC}^2}{4\pi^2 R_L} \approx 0.2 P_{om}$（发生在 $V_{om} = \dfrac{2}{\pi}\cdot\dfrac{V_{CC}}{2} = \dfrac{V_{CC}}{\pi}$ 处）
    - 理想最高效率仍为 $\eta_{\max} = \dfrac{\pi}{4} \approx 78.5\%$
    - 选型要求：$BV_{CEO} > V_{CC}$，$I_{CM} > \dfrac{V_{CC}}{2R_L}$，$P_{CM} > 0.2 P_{om}$
- **工程细节**：
    - 耦合电容 $C_o$ 决定了下限截止频率 $f_L = \frac{1}{2\pi R_L C_o}$，驱动 $4\sim 8\,\Omega$ 扬声器时通常需 $470\sim 2200\,\mu\text{F}$。
    - 为防止正半周激励级供电不足导致正峰提前削波，常在偏置上拉电阻处加**自举电路（Bootstrap）**，利用输出电压正跳变抬高驱动级供电电位。

### 3. OCL、OTL 与 BTL 拓扑性能与公式全对比（武理 PPT S28 完整对照表）

| 性能参数 | 双电源 OCL（$0 \le V_{om} \le V_{CC}$） | 单电源 OTL（$0 \le V_{om} \le V_{CC}/2$） | 单电源桥式 BTL（$0 \le V_{om} \le V_{CC}$） |
| :--- | :---: | :---: | :---: |
| **输出隔直电容** | 无（低频特性好） | 需大电容 $C_o$（低频特性差） | 无（双端浮地输出） |
| **实际平均输出功率 $P_o$** | $\dfrac{V_{om}^2}{2R_L}$ | $\dfrac{V_{om}^2}{2R_L}$ | $\dfrac{V_{om}^2}{2R_L}$ |
| **最大输出功率 $P_{om}$（理想）** | $\dfrac{V_{CC}^2}{2R_L}$ | $\dfrac{V_{CC}^2}{8R_L}$ | $\dfrac{V_{CC}^2}{2R_L}$（OTL 的 4 倍） |
| **电源供给功率 $P_V$** | $\dfrac{2}{\pi}\cdot\dfrac{V_{CC}V_{om}}{R_L}$ | $\dfrac{1}{\pi}\cdot\dfrac{V_{CC}V_{om}}{R_L}$ | $\dfrac{2}{\pi}\cdot\dfrac{V_{CC}V_{om}}{R_L}$ |
| **转换效率 $\eta$** | $\dfrac{\pi}{4}\cdot\dfrac{V_{om}}{V_{CC}}\;(\le 78.5\%)$ | $\dfrac{\pi}{2}\cdot\dfrac{V_{om}}{V_{CC}}\;(\le 78.5\%)$ | $\dfrac{\pi}{4}\cdot\dfrac{V_{om}}{V_{CC}}\;(\le 78.5\%)$ |
| **单管管耗 $P_{T1}=P_{T2}$** | $\dfrac{V_{CC}V_{om}}{\pi R_L} - \dfrac{V_{om}^2}{4R_L}$ | $\dfrac{V_{CC}V_{om}}{2\pi R_L} - \dfrac{V_{om}^2}{4R_L}$ | 每管 $\dfrac{V_{CC}V_{om}}{2\pi R_L} - \dfrac{V_{om}^2}{8R_L}$ |
| **功放管耐压要求 $BV_{CEO}$** | $> 2V_{CC}$ | $> V_{CC}$ | $> V_{CC}$ |

### 4. MOS 甲乙类互补对称电路

将双极型功放管替换为互补功率 MOSFET（增强型 NMOS + PMOS）构成甲乙类源极跟随器时，核心难点在于栅源阈值电压之和 $V_{TN} + \lvert V_{TP} \rvert$ 较大（通常 $4\sim 8\text{ V}$）：

- **偏置设置**：可用串联二极管串、稳压管或 $V_{GS}$ 倍增电路在两管栅极间建立略高于 $V_{TN} + \lvert V_{TP} \rvert$ 的直流偏压，使静态漏极电流 $I_{DQ}$ 处于微导通状态，消除过零死区。
- **热稳定性优势**：在大电流工作区，功率 MOSFET 载流子迁移率随温度升高而下降，漏极电流呈负温度系数（$R_{DS(\text{on})}$ 呈正温度系数），天然抑制热奔，不像功率 BJT 那样必须做严格的紧耦合热跟踪补偿。
- **摆幅损失**：若前级与末级共用同一电源 $\pm V_{CC}$，因导通需维持较高 $v_{GS}$，最大输出电压幅值受限于 $V_{CC} - V_{GS(\text{on})}$；实际芯片常对驱动级采用略高电压的自举/升压供电以拓展摆幅。

---

## 9.5 丁类（D 类）功率放大电路原理简介

线性功放（甲/乙/甲乙类）中功放管工作在放大区，管压降与大电流同时存在，必然产生显著管耗。**丁类（D 类）功放**让功率 MOSFET 工作在高频**开关状态**，从根本上突破线性效率瓶颈。

1. **信号链路架构**：
    - **PWM 调制器**：将低频模拟输入信号 $v_i$ 与高频三角波载波 $v_{\text{tri}}$（开关频率 $f_s$ 一般为最高信号频率的 $10$ 倍以上，音频常取 $250\text{ kHz}\sim 1\text{ MHz}$）送入高速比较器，输出占空比随 $v_i$ 线性变化的脉宽调制（PWM）脉冲序列。
    - **功率开关级**：采用半桥或全桥（H 桥）MOSFET 对 PWM 脉冲进行功率放大。理想开关导通时 $v_{DS} = 0$、截止时 $i_D = 0$，瞬时功耗 $p_T = v_{DS} i_D \equiv 0$，理论效率达 **$100\%$**。
    - **解调低通滤波器**：末级二阶 LC 低通滤波器滤除高频开关载波及其谐波，仅保留平均分量还原出放大后的音频信号驱动 $R_L$（部分微型扬声器可利用音圈自身电感实现“无滤波器 D 类”）。
2. **实际损耗与工程考量**：
    - 实际效率约 $85\%\sim 95\%$，损耗来源于导通损耗 $I^2 R_{DS(\text{on})}$、栅极充放电损耗与开关交叠损耗。
    - **死区时间（Dead Time）**：上下桥臂切换时必须插入纳秒级死区以防电源直通短路，但死区会引起波形畸变。
    - **电源抑制与 EMI**：开环 D 类功放电源纹波会直接调制到输出端（PSRR 差），高速开关边沿易产生强电磁干扰（EMI），工程上常采用闭环负反馈与展频调制加以抑制。

---

## 9.6 功率管

| 器件类型 | 器件结构与控制方式 | 核心优势 | 局限性与注意事项 | 典型功率/频率场景 |
| :--- | :--- | :--- | :--- | :--- |
| **功率 BJT** | 双极型，**电流控制**（基极需较大驱动电流） | 导通饱和压降 $V_{CES}$ 低、成本低、线性音频特性成熟 | 存在存储时间开关慢、负温度系数易**热奔与二次击穿**、SOA 受限 | 模拟音频功放、低频线性电源 |
| **VMOSFET / DMOSFET** | 垂直/双扩散结构，**电压控制**（栅极绝缘，高输入阻抗） | 开关速度极快（无少子存储）、无二次击穿、$R_{DS(\text{on})}$ 具正温度系数易并联 | 高耐压下导通电阻 $R_{DS(\text{on})}$ 急剧增大（$\propto BV^{2.5}$）、栅极输入电容大需强瞬态驱动 | D 类功放、开关电源（数十 kHz～MHz）、低压大电流驱动 |
| **IGBT** | 绝缘栅双极型晶体管（MOS 栅极 + BJT 集电区） | 兼具 MOS 高输入阻抗易驱动与 BJT 高压大电流低导通压降优点 | 关断存在电流拖尾现象，开关频率低于 MOSFET（常在数 kHz～数十 kHz） | 高压大功率逆变器、电机变频驱动、工业电源 |

- **热阻与散热计算**：功率器件可靠性受限于最高允许结温 $T_{JM}$（硅管通常 $150^\circ\text{C}$）。稳态热平衡满足热欧姆定律：

    $$
    T_J = T_A + P_T R_{\theta JA} = T_A + P_T (R_{\theta JC} + R_{\theta CS} + R_{\theta SA}) \le T_{JM}
    $$

    其中 $T_A$ 为环境温度，$R_{\theta JC}$、$R_{\theta CS}$、$R_{\theta SA}$ 分别为结-壳、壳-散热片（含导热硅脂/绝缘垫）及散热片-空气热阻。

- **安全工作区（SOA）、二次击穿与工程可靠性保护（武理 PPT 9.6）**：
    - 功率管输出特性曲线上由 $I_{CM}$、$BV_{CEO}$、$P_{CM}$ 与（仅 BJT 存在的）**二次击穿线**围成安全工作区。二次击穿源于结面电流分布不均形成局部“热斑”引发热击穿，即便总功耗未超 $P_{CM}$ 也会突然失效。
    - **提高功率 BJT 可靠性的三大降额铁律**：最坏条件下，① 工作电压（含冲击）不超过极限值的 **$80\%$**；② 工作电流不超过极限值的 **$80\%$**；③ 工作功耗不超过该环境温度下最大允许功耗的 **$50\%$**。
    - **感性负载过压保护**：驱动扬声器、继电器或电机等感性负载时，在负载两端并联续流二极管（或 RC 吸收网络），或在功率管 $c, e$ 间并联适当 $V_Z$ 的稳压管吸收关断瞬态尖峰电压。

**表 9.6.1 典型功率半导体器件参数样例（康华光第7版 p.375）**：

| 型号 | 器件类型 | 主要极限参数 |
| :--- | :--- | :--- |
| **2N3055** | 功率 BJT | $V_{CE(\max)} = 60\,\text{V}$，$I_{C(\max)} = 15\,\text{A}$，$P_{C(\max)} = 115\,\text{W}$ |
| **2N6678** | 功率 BJT | $V_{CE(\max)} = 400\,\text{V}$，$I_{C(\max)} = 20\,\text{A}$，$P_{C(\max)} = 175\,\text{W}$ |
| **IRFP264** | 功率 MOSFET | $V_{DS(\max)} = 200\,\text{V}$，$I_{D(\max)} = 46\,\text{A}$，$P_{D(\max)} = 280\,\text{W}$ |
| **BUZ380** | 功率 MOSFET | $V_{DS(\max)} = 1000\,\text{V}$，$I_{D(\max)} = 8\,\text{A}$，$P_{D(\max)} = 150\,\text{W}$ |
| **GT40M101** | 功率 IGBT | $V_{CES} = 900\,\text{V}$，$I_{C(\max)} = 40\,\text{A}$，$P_{D(\max)} = 90\,\text{W}$ |
| **IRG4PH30KPBF** | 功率 IGBT | $V_{CES} = 1200\,\text{V}$，$I_{C(\max)} = 40\,\text{A}$，$P_{D(\max)} = 100\,\text{W}$ |

---

## 9.7 集成功率放大器举例

<figure class="ed-figure" markdown="span">
  ![图 9-6 BJT 集成音频功率放大器 LM386 典型应用电路（1/8 脚 10uF 增益 200 倍与输出低通滤波）](../../assets/analog/ch09/c09-06-lm386-audio-amp.png)
  <figcaption>图 9-6 经典集成音频功放 LM386 典型应用电路（$10\,\text{k}\Omega$ 音量调节、1/8 脚 $10\,\mu\text{F}$ 设 200 倍增益、输出低通消振与 $250\,\mu\text{F}$ 隔直驱动 $8\,\Omega$ 扬声器，武理 PPT）</figcaption>
</figure>

现代电子系统中，中小功率功放大多采用单片集成电路，内置过流保护、过热关断与短路保护：

- **低压单电源小功率功放（LM386）**：典型供电 $4\sim 12\text{ V}$，内部采用甲乙类 OTL 架构与电阻负反馈网络，默认电压增益 $20$（$26\text{ dB}$），外接 1、8 脚电容可提升至 $200$（$46\text{ dB}$），适合便携语音提示与实验电路。
- **高保真模拟集成功放（TDA2030 / LM1875）**：支持单电源 OTL 或双电源 OCL 接法，输出功率 $10\sim 30\text{ W}$，外围仅需反馈电阻与消振 RC 网络（茹贝尔网络防止感性扬声器高频自激）。
- **桥接与 D 类集成功放（TDA2003 BTL / TPA3116）**：在车载 $12\text{ V}$ 或电池供电等低压场景下，采用 BTL 桥接可将输出功率提升至 OTL 的 4 倍；而集成 D 类功放芯片可单芯片输出数十瓦功率且仅需极小散热片。

---

## 典型解题思路与分析步骤

**题型：互补对称功放（OCL / OTL）性能计算与器件选型**

1. **辨拓扑与定有效供电**：判断是双电源 OCL（等效供电电压 $V_{\text{eff}} = V_{CC}$）、单电源 OTL（$V_{\text{eff}} = \frac{1}{2}V_{CC}$）还是 BTL（$V_{\text{eff}} = V_{CC}$，负载两倍摆幅）。
2. **求最大不失真输出幅值 $V_{om}$**：
    - 若题目给出 $V_{CES}$：$V_{om} = V_{\text{eff}} - V_{CES}$；若未给则近似 $V_{om} \approx V_{\text{eff}}$。
    - 若前级驱动能力受限（例如运放输出摆幅限制或电阻压降），取末级极限与驱动极限中的**较小值**作为实际 $V_{om}$。
3. **计算 $P_{om}$、$P_V$ 与 $\eta$**：直接代入 $P_o = \frac{V_{om}^2}{2R_L}$、$P_V = \frac{2 V_{\text{eff}} V_{om}}{\pi R_L}$（OTL 中单电源平均电流仍为 $\frac{V_{om}}{\pi R_L}$，故 $P_V = V_{CC}\frac{V_{om}}{\pi R_L} = \frac{2 (\frac{1}{2}V_{CC}) V_{om}}{\pi R_L}$）及 $\eta = \frac{P_o}{P_V}$。
4. **校核单管最大管耗 $P_{T1\max}$**：
    - 判断最大管耗对应点 $V_{om}^* = \frac{2}{\pi}V_{\text{eff}}$ 是否落在允许输出范围 $[0, V_{om,\max}]$ 内（通常满足）。
    - 计算 $P_{T1\max} = \frac{V_{\text{eff}}^2}{\pi^2 R_L} \approx 0.2 P_{om(\text{理想})}$，并与 $P_{CM}$ 比较。
5. **完成三指标选型**：核对 $BV_{CEO} > 2V_{\text{eff}}$、$I_{CM} > \frac{V_{om,\max}}{R_L}$、$P_{CM} > P_{T1\max}$。

**典型例题速演**：已知双电源互补对称 OCL 电路 $V_{CC} = 15\text{ V}$，$R_L = 8\,\Omega$，功放管饱和压降 $V_{CES} = 1\text{ V}$。求最大不失真输出功率 $P_{om}$、此时效率 $\eta$ 及单管选型下限。

- **解**：
    1. 最大不失真输出幅值 $V_{om} = V_{CC} - V_{CES} = 14\text{ V}$，最大输出功率为：

        $$
        P_{om} = \frac{14^2}{2 \times 8} = 12.25\text{ W}
        $$

    2. 此时电源供给功率 $P_V = \frac{2 \times 15 \times 14}{\pi \times 8} \approx 16.71\text{ W}$，转换效率 $\eta = \frac{12.25}{16.71} \approx 73.3\%$（亦可直接算 $\frac{\pi}{4}\times\frac{14}{15} \approx 73.3\%$）。
    3. 功放管最恶劣热耗点 $V_{om}^* = \frac{2}{\pi}\times 15 \approx 9.55\text{ V} < 14\text{ V}$，单管最大管耗为：

        $$
        P_{T1\max} = \frac{V_{CC}^2}{\pi^2 R_L} = \frac{15^2}{\pi^2 \times 8} \approx 2.85\text{ W}
        $$

    4. 选型要求：$BV_{CEO} > 2V_{CC} = 30\text{ V}$，$I_{CM} > \frac{14}{8} = 1.75\text{ A}$，$P_{CM} > 2.85\text{ W}$（工程一般留 $1.5\sim 2$ 倍安全裕量）。

**常见故障波形与诊断对照**：

| 异常输出波形现象 | 典型故障根源 | 排查与修正措施 |
| :--- | :--- | :--- |
| **过零处出现水平台阶（死区）** | 偏置电压不足或偏置二极管短路，退化为纯乙类 | 检查 $D_1, D_2$ 或调大 $V_{BE}$ 倍增电阻比 $R_1/R_2$ |
| **静态发烫甚至烧管** | 静态偏压过高引发热失控，或无热跟踪补偿 | 检查偏置回路开路、确认温度补偿管贴合散热片 |
| **正半周或负半周单侧提前削波** | OCL 静态中点漂离 $0\text{ V}$ 或 OTL 中点偏离 $\frac{1}{2}V_{CC}$ | 调节直流负反馈偏置点使中点归位；检查自举电容 |
| **高频自激啸叫或波形毛刺** | 扬声器感性阻抗与分布电容破坏反馈相位裕度 | 输出端并接茹贝尔（Zobel）RC 消振网络与电源去耦电容 |

!!! warning "高频易错点"
    1. **误把满功率时的管耗当成最大管耗**：乙类/甲乙类 OCL 满载输出（$V_{om} \approx V_{CC}$）时效率最高（$78.5\%$），单管管耗仅约 $0.137 P_{om}$；**最大管耗出现在 $V_{om} = \frac{2}{\pi}V_{CC} \approx 0.637 V_{CC}$ 时**，达 $0.2 P_{om}$。
    2. **混淆总管耗与单管管耗**：$P_{T\max} \approx 0.4 P_{om}$ 是两只管子的总管耗，选型 $P_{CM}$ 对应的是**单管**最大管耗 $P_{T1\max} \approx 0.2 P_{om}$。
    3. **OTL 与 OCL 功率差 4 倍而非 2 倍**：同为标称电压 $V_{CC}$，OTL 有效摆幅减半（$\frac{1}{2}V_{CC}$），输出功率与电压平方成正比，故 $P_{om,\text{OTL}} = \frac{V_{CC}^2}{8R_L} = \frac{1}{4} P_{om,\text{OCL}}$。
    4. **漏乘 2 导致耐压选错**：OCL 电路单管截止时承受的反向电压接近 $2V_{CC}$，选型须 $BV_{CEO} > 2V_{CC}$；而 OTL 只需 $BV_{CEO} > V_{CC}$。
    5. **忽略 $V_{CES}$ 的精确计算**：当 $V_{CC}$ 较小（如 $9\text{ V}$、$12\text{ V}$）且题干明确给出 $V_{CES}$ 时，必须用 $P_{om} = \frac{(V_{\text{eff}}-V_{CES})^2}{2R_L}$ 计算，不可直接套用理想公式。
    6. **OTL 中点电位失调**：静态 $V_K \ne \frac{1}{2}V_{CC}$ 时，正负半周将出现不对称削波，导致最大不失真输出幅值受限于 $\min(V_K, V_{CC}-V_K) - V_{CES}$。

---

## 常见疑难问题解答（辅导书精粹）

<figure class="ed-figure" markdown="span">
  ![图 9-8 辅导书原图：三级功放最大输出功率四重制约分析（左）与变压器耦合功放最佳负载功率三角形（右）](../../assets/analog/guide/g09-01-pa-qa.png)
  <figcaption>图 9-8 辅导书原图：三级实用 OCL 功放（左，图 9.2.1）与变压器耦合功放最佳负载功率三角形图解（右，图 9.2.3）</figcaption>
</figure>

### Q1：实际功放电路的最大输出功率 $P_{om}$ 究竟受哪四个因素联合制约？（图 9-8 左，经典工程核算！）
设图 9-8（左）OCL 功放采用 $\pm 15\,\text{V}$ 供电、$R_L = 8\,\Omega$，功放管 $T_3, T_4$ 参数为 $P_{CM}=1\,\text{W},\; V_{CES}=2\,\text{V},\; I_{CM}=1\,\text{A},\; V_{(BR)CEO}>30\,\text{V}$，闭环电压增益 $A_{vf} = 1 + R_2/R_1 = 11$。求实际允许的最大不失真输出功率不能只算电源一项，必须**四项逐一校核并取最小值**：

1. **受电源与饱和压降限制**：$V_{om1} = V_{CC} - V_{CES} = 13\,\text{V} \implies P_{om1} = \dfrac{13^2}{2\times 8} \approx 10.6\,\text{W}$；
2. **受单管最大功耗 $P_{CM}$ 限制**：由 $P_{CM} \ge 0.2 P_{om} \implies P_{om2} = \dfrac{1\,\text{W}}{0.2} = 5\,\text{W}$；
3. **受集电极最大电流 $I_{CM}$ 限制**：$I_{om} \le I_{CM} = 1\,\text{A} \implies P_{om3} = \dfrac{1}{2}I_{CM}^2 R_L = \dfrac{1}{2}\times 1^2\times 8 = \mathbf{4\,\text{W}}$；
4. **综合取最严约束**：实际最大允许输出功率仅 **$P_{om} = \min(10.6,\; 5,\; 4) = \mathbf{4\,\text{W}}$**！且此时前级必须能提供有效值 $V_i = \dfrac{\sqrt{R_L P_{om}}}{A_{vf}} = \dfrac{\sqrt{8\times 4}}{11} \approx 0.51\,\text{V}$ 的足够驱动信号！

### Q2：变压器耦合功放如何选取最佳匝比 $n$？（图 9-8 右）
当负载 $R_L = 16\,\Omega$ 折合到集电极的等效交流负载 $R_L' = n^2 R_L$ 过小（$n=2$）时易发生**截止失真**，过大（$n=6$）时易发生**饱和失真**；只有当**上下两个功率三角形面积相等**（交流负载线同时逼近截止与饱和边界，$R_L' = V_{CEQ}/I_{CQ} = 300\,\Omega \implies n \approx 4.33$）时，才能获得最大不失真输出功率！

## 经典习题与综合例题精解

<figure class="ed-figure" markdown="span">
  ![图 9-9 辅导书原图：第 9 章经典习题电路（题 9.3.2 双电源 OCL、题 9.4.3 单电源 OTL 故障分析与题 9.4.5 双电源甲乙类 OCL）](../../assets/analog/guide/g09-02-pa-ex.png)
  <figcaption>图 9-9 辅导书原图：乙类双电源 OCL（左，题 9.3.2）、单电源甲乙类 OTL 故障排查（中，题 9.4.3）与双电源甲乙类 OCL（右，题 9.4.5）</figcaption>
</figure>

??? example "题 9.3.2 & 9.3.3：双电源互补 OCL 正向校核与按目标功率反求电源电压"
    **题目 A（题 9.3.2，图 9-9 左）**：$V_{CC} = 12\,\text{V},\; R_L = 16\,\Omega$，忽略 $V_{CES}$。求 $P_{om}$、单管最小允许管耗 $P_{CM}$ 与耐压 $V_{(BR)CEO}$。

    **解答 A**：

    - $P_{om} = \dfrac{V_{CC}^2}{2R_L} = \dfrac{144}{32} = \mathbf{4.5\,\text{W}}$；
    - $P_{CM} \ge 0.2 P_{om} = \mathbf{0.9\,\text{W}}$；
    - $V_{(BR)CEO} \ge 2V_{CC} = \mathbf{24\,\text{V}}$。

    **题目 B（题 9.3.3）**：若负载 $R_L = 8\,\Omega$，要求最大输出功率 $P_{om} = 9\,\text{W}$（忽略 $V_{CES}$），反求最小供电电压 $V_{CC}$、$I_{CM}$、电源消耗 $P_V$ 及所需输入电压有效值 $V_i$。

    **解答 B**：

    - $V_{CC} \ge \sqrt{2R_L P_{om}} = \sqrt{2\times 8\times 9} = \mathbf{12\,\text{V}}$；
    - $I_{CM} \ge \dfrac{V_{CC}}{R_L} = \mathbf{1.5\,\text{A}}$，$V_{(BR)CEO} \ge 24\,\text{V}$，$P_{CM} \ge 0.2\times 9 = \mathbf{1.8\,\text{W}}$；
    - 电源供给 $P_V = \dfrac{2V_{CC}^2}{\pi R_L} = \dfrac{2\times 144}{\pi\times 8} \approx \mathbf{11.46\,\text{W}}$；射极输出 $A_v\approx 1$，输入有效值 $V_i \approx \dfrac{V_{CC}}{\sqrt{2}} \approx \mathbf{8.49\,\text{V}}$。

??? example "题 9.3.4：非满幅输入时的功率、管耗与效率对比（验证 $V_{om} = 0.637 V_{CC}$ 管耗陷阱！）"
    **题目**：图 9-9（左）OCL 中 $V_{CC}=20\,\text{V},\; R_L=8\,\Omega$。分别求：（1）输入有效值 $V_i = 10\,\text{V}$；（2）输入幅值 $V_{im} = 20\,\text{V}$ 时的 $P_o, P_V, P_T$ 与 $\eta$。

    **解答**：

    - **工况（1）$V_{om} = \sqrt{2}\times 10 \approx 14.14\,\text{V}$**（接近最恶劣热耗点 $\frac{2}{\pi}\times 20 = 12.73\,\text{V}$！）：
        - $P_o = \dfrac{10^2}{8} = \mathbf{12.5\,\text{W}}$；$P_V = \dfrac{2\times 20\times 14.14}{\pi\times 8} \approx \mathbf{22.5\,\text{W}}$；
        - 两管总管耗 **$P_T = P_V - P_o = \mathbf{10.0\,\text{W}}$**（单管 $5\,\text{W}$），效率 $\eta = 12.5/22.5 \approx \mathbf{55.6\%}$。
    - **工况（2）$V_{om} = 20\,\text{V}$（满幅输出）**：
        - $P_o = \dfrac{20^2}{2\times 8} = \mathbf{25\,\text{W}}$；$P_V = \dfrac{2\times 20^2}{\pi\times 8} \approx \mathbf{31.83\,\text{W}}$；
        - 两管总管耗反而**下降至 $P_T = 31.83 - 25 = \mathbf{6.83\,\text{W}}$**（单管 $3.42\,\text{W}$），效率达理论极限 **$\eta = \mathbf{78.5\%}$**！

??? example "题 9.4.3：单电源甲乙类 OTL 功放调试与“偏置二极管开路烧管”经典故障分析（必考！）"
    **题目**：如图 9-9（中，图题 9.4.3），$V_{CC}=12\,\text{V},\; R_L=8\,\Omega$。（1）静态时 $C_2$ 两端电压应调为多少？调哪个电阻？（2）动态输出出现交越失真应调哪个电阻？（3）若 $R_1 = R_3 = 1.1\,\text{k}\Omega,\; \beta = 40,\; |V_{BE}|=0.7\,\text{V},\; P_{CM}=400\,\text{mW}$，当 **$D_1, D_2$ 或 $R_2$ 中任意一个开路**时会产生什么严重后果？

    **解答**：

    1. 静态中点应调为 **$V_{C2} = \dfrac{1}{2}V_{CC} = \mathbf{6\,\text{V}}$**，通过调节 $R_1$ 或 $R_3$ 实现；
    2. 出现交越失真说明静态微导通偏置不足，应**适当增大 $R_2$**（增大两管基极间压差）；
    3. **灾难性烧管故障计算**：一旦 $D_1, D_2$ 或 $R_2$ 任一开路，$T_1$ 与 $T_2$ 基极间失去钳位，两管同时获得极大静态基极电流，产生极大直通静态电流：

        $$
        I_{BQ} = \frac{V_{CC} - 2|V_{BE}|}{R_1 + R_3} \cdot \frac{1}{\text{...}} \implies P_{T1} = P_{T2} \approx \beta\cdot\frac{V_{CC}-2|V_{BE}|}{R_1+R_3}\cdot\frac{V_{CC}}{2} \approx 40\times \frac{12-1.4}{2.2\,\text{k}\Omega}\times 6\,\text{V} = \mathbf{1156\,\text{mW}} \gg P_{CM}(400\,\text{mW})
        $$

        **两只功放管会瞬间过热烧毁！**（因此工程中偏置电路严禁出现虚焊开路！）

??? example "题 9.4.5：双电源甲乙类 OCL 功放（带推动级 $T_3$）性能核算"
    **题目**：如图 9-9（右，图题 9.4.5），$V_{CC}=24\,\text{V},\; R_L=6\,\Omega$，$T_3$ 推动级电压增益 $-16$，末级跟随增益 $1$。当输入正弦有效值 $V_i = 1\,\text{V}$ 时，求 $P_o, P_V, P_T$ 与 $\eta$。

    **解答**：

    - 输出有效值 $V_o = 16\times 1 = 16\,\text{V}$，幅值 $V_{om} = 16\sqrt{2} \approx 22.63\,\text{V} < 24\,\text{V}$（不削波！）；
    - 输出功率 $P_o = \dfrac{V_o^2}{R_L} = \dfrac{16^2}{6} \approx \mathbf{42.67\,\text{W}}$；
    - 电源供给 $P_V = \dfrac{2 V_{CC} V_{om}}{\pi R_L} = \dfrac{2\times 24\times 22.63}{\pi\times 6} \approx \mathbf{57.62\,\text{W}}$；
    - 两管总管耗 $P_T = P_V - P_o \approx \mathbf{14.95\,\text{W}}$（单管 $7.48\,\text{W}$），效率 $\eta = \dfrac{42.67}{57.62} \approx \mathbf{74.1\%}$。

---

## 本章核心公式速查

| 物理量 | 双电源 OCL（$\pm V_{CC}$） | 单电源 OTL（$+V_{CC}$） | 说明 |
| :--- | :--- | :--- | :--- |
| **最大不失真输出功率 $P_{om}$** | $\frac{(V_{CC} - V_{CES})^2}{2R_L} \approx \frac{V_{CC}^2}{2R_L}$ | $\frac{(\frac{1}{2}V_{CC} - V_{CES})^2}{2R_L} \approx \frac{V_{CC}^2}{8R_L}$ | 正弦波不削波极限 |
| **电源供给平均功率 $P_V$** | $\frac{2 V_{CC} V_{om}}{\pi R_L}$ | $\frac{V_{CC} V_{om}}{\pi R_L}$ | 任意输出幅值 $V_{om}$ |
| **转换效率 $\eta$** | $\frac{\pi}{4}\frac{V_{om}}{V_{CC}} \le 78.5\%$ | $\frac{\pi}{4}\frac{V_{om}}{V_{CC}/2} \le 78.5\%$ | $V_{CES}=0$ 时达极限 |
| **单管最大管耗 $P_{T1\max}$** | $\frac{V_{CC}^2}{\pi^2 R_L} \approx 0.2 P_{om}$ | $\frac{V_{CC}^2}{4\pi^2 R_L} \approx 0.2 P_{om}$ | 发生在 $V_{om}=\frac{2}{\pi}V_{\text{eff}}$ |
| **功放管耐压要求 $BV_{CEO}$** | $> 2V_{CC}$ | $> V_{CC}$ | 另一管饱和时承受峰值 |
| **功放管电流要求 $I_{CM}$** | $> \frac{V_{CC}-V_{CES}}{R_L}$ | $> \frac{\frac{1}{2}V_{CC}-V_{CES}}{R_L}$ | 负载峰值电流 |
| **$V_{BE}$ 倍增偏置电压** | $V_{CE} \approx \left(1+\frac{R_1}{R_2}\right)V_{BE}$ | 同左 | 调节静态微导通电流 |
| **功率器件稳态结温** | $T_J = T_A + P_T(R_{\theta JC}+R_{\theta CS}+R_{\theta SA})$ | 同左 | 须满足 $T_J \le T_{JM}$ |
