# 第 5 章 双极结型三极管（BJT）及其放大电路

!!! info "本章学习目标（严格对齐康华光第 7 版 & WUT 模电课件）"
    1. 彻底理解 **BJT（NPN/PNP）的内部结构特征、放大条件、载流子传输与电流分配方程**（$\alpha, \beta, I_{CBO}, I_{CEO}$）、三大工作区判别及温度影响。
    2. 熟练掌握 **基本共射极放大电路** 的元件作用、直流通路、交流通路、阻容耦合与直接耦合实用电路，以及 **图解分析法**（输入/直流/交流负载线、截止失真与饱和失真及消除措施）。
    3. 彻底掌握 **BJT 的 H 参数推导、完整与简化小信号等效模型**（$r_{be} = r_{bb'} + (1+\beta)\dfrac{V_T}{I_{EQ}}$），熟练完成“求 $Q$ 点 → 画交流通路 → 画微变等效电路 → 求 $A_v, A_{vs}, R_i, R_o$”四步法。
    4. 全面掌握 **基极分压式射极稳定偏置电路**（含双电源阻容/直耦及恒流源偏置）、**共集电极（射极输出器）**、**共基极** 三组态性能对比，以及 **FET 与 BJT 深度对比** 和 **多级组合电路（CE-CC、CE-CB、CC-CC 达林顿与 BiCMOS）**。

---

## 5.1 双极结型三极管（BJT）

### 5.1.1 结构特征、符号与放大条件

双极结型三极管（Bipolar Junction Transistor，**BJT**）内部包含三个半导体区、两个背靠背的 PN 结（**发射结 $J_E$**、**集电结 $J_C$**）和三个电极（发射极 $e$、基极 $b$、集电极 $c$），因同时存在**自由电子和空穴两种载流子**参与导电而得名。

- **制造工艺三大结构特征（实现放大的内部条件）**：
    1. **发射区高掺杂**：多子浓度最高，负责向基区高效注入载流子；
    2. **基区极薄且低掺杂**：厚度仅微米级、多子浓度最低，使注入载流子在基区复合极少，绝大部分顺利扩散至集电结边缘；
    3. **集电区面积大**：利于收集从基区扩散过来的非平衡少子，并利于散热。（正因发射区与集电区掺杂浓度和面积严重不对称，**$e$ 与 $c$ 不可互换使用**！）
- **实现电流放大的外部条件**：**发射结正向偏置，集电结反向偏置**（对 NPN 管：$v_{BE} > V_{\mathrm{on}}$ 且 $v_{CB} \ge 0$，即 $V_C \ge V_B > V_E$；对 PNP 管：$V_E > V_B \ge V_C$）。符号中发射极箭头方向表示**发射结正偏时的实际电流方向**（NPN 箭头向外，PNP 箭头向内）。

### 5.1.2 放大状态下的载流子传输过程与电流分配关系

以 NPN 管为例，发射结正偏、集电结反偏时内部存在三大运动：

1. **扩散形成发射极电流 $I_E$**：发射区大量电子扩散进入基区形成 $I_{EN}$（基区空穴反扩散极微弱 $I_{EP}\ll I_{EN}$，故 $I_E \approx I_{EN}$）。
2. **复合形成基极电流 $I_B$**：极少数电子在极薄基区与空穴复合形成 $I_{BN}$，由基极电源补充空穴维持电中性。
3. **漂移形成集电极电流 $I_C$**：绝大部分电子到达反偏的集电结边缘，被强内电场拉入集电区形成收集电流 $I_{CN}$，再叠加集电结本身的反向饱和电流 $I_{CBO}$，即 $I_C = I_{CN} + I_{CBO}$。

<figure class="ed-figure" markdown="span">
  ![图 5-1 NPN 型 BJT 结构特征与放大状态下载流子传输过程](../../assets/analog/ch05/c05-01-bjt-struct-carriers.png)
  <figcaption>图 5-1 NPN 型 BJT 结构特征（左）与放大状态下载流子扩散、复合、漂移传输过程（右）</figcaption>
</figure>

**必须熟记的电流分配核心方程与推导**（不论何种组态均严格成立）：

1. 由三极管节点 KCL 与物理传输关系：

    $$
    I_E = I_B + I_C, \qquad I_C = I_{CN} + I_{CBO} = \alpha I_E + I_{CBO} \qquad \left(\alpha = \frac{I_{CN}}{I_E} \approx 0.90\text{--}0.998\right)
    $$

2. 将 $I_E = I_B + I_C$ 代入 $I_C = \alpha I_E + I_{CBO}$，消去 $I_E$：

    $$
    I_C = \alpha(I_B + I_C) + I_{CBO} \;\Longrightarrow\; (1 - \alpha)I_C = \alpha I_B + I_{CBO} \;\Longrightarrow\; I_C = \frac{\alpha}{1 - \alpha} I_B + \frac{1}{1 - \alpha} I_{CBO}
    $$

3. 定义共射电流放大系数 $\beta = \dfrac{\alpha}{1 - \alpha}$（故 $1 + \beta = \dfrac{1}{1 - \alpha}$，典型值 $20\text{--}300$）和集-射极穿透电流 $I_{CEO} = (1 + \beta)I_{CBO}$，即得工程核心关系式：

    $$
    I_C = \beta I_B + I_{CEO} \approx \beta I_B, \qquad I_E = I_B + I_C = (1 + \beta)I_B + I_{CEO} \approx (1 + \beta)I_B
    $$

---

### 5.1.3 三种接法（组态）与 $I\text{-}V$ 特性曲线

以哪个电极作为输入、输出回路的公共端，BJT 有 **共基（CB）、共射（CE）、共集（CC）** 三种接法。其中共射接法最具代表性：

1. **共射输入特性曲线** $i_B = f(v_{BE})\big|_{v_{CE}=\text{const}}$：
    - $v_{CE} = 0\,\mathrm{V}$ 时相当于发射结正向伏安特性（死区 → 非线性区 → 近似线性区；硅管开启电压 $V_{\mathrm{on}}\approx 0.5\,\mathrm{V}$，导通压降 $V_{BE(\mathrm{on})}\approx 0.6\text{--}0.7\,\mathrm{V}$）。
    - $v_{CE} \ge 1\,\mathrm{V}$ 后集电结进入反偏，收集能力增强使基区复合减少，同等 $v_{BE}$ 下 $i_B$ 减小，曲线**明显右移**；$v_{CE}$ 再增大时收集能力趋于饱和，曲线几乎重合。
2. **共射输出特性曲线** $i_C = f(v_{CE})\big|_{i_B=\text{const}}$ 及三大工作区判别：

| 工作状态 | 两个 PN 结偏置 | 硅 NPN 管电压/电流判据 | 物理本质 |
| :--- | :--- | :--- | :--- |
| **截止区** | 发射结反偏（或零偏），集电结反偏 | $v_{BE} < V_{\mathrm{on}}$，$i_B \approx 0$，$i_C = I_{CEO} \approx 0$，$v_{CE} \approx V_{CC}$ | 位于 $i_B=0$ 曲线下方，等效开关“断开” |
| **放大区**（线性区） | 发射结正偏，集电结反偏 | $v_{BE} \approx 0.7\,\mathrm{V}$，$v_{CE} \ge v_{BE}$（$V_C > V_B > V_E$），$i_C = \beta i_B$ | 曲线基本水平等距，$i_C$ 仅受控于 $i_B$，**信号放大必工作于此区** |
| **饱和区** | 发射结正偏，集电结正偏 | $v_{BE} \approx 0.7\,\mathrm{V}$，$v_{CE} = V_{CES} \approx 0.2\text{--}0.3\,\mathrm{V} < v_{BE}$，$i_C < \beta i_B$ | 失去线性控制关系（$i_C$ 不再随 $i_B$ 增大），等效开关“闭合” |

<figure class="ed-figure" markdown="span">
  ![图 5-2 BJT 三种组态及共射输入、输出特性曲线与三区划分](../../assets/analog/ch05/c05-02-bjt-3configs-iv.png)
  <figcaption>图 5-2 BJT 三种基本接法（上）及共射测试电路、输入特性曲线与输出特性曲线三区划分（下）</figcaption>
</figure>

---

### 5.1.4 BJT 的主要参数与温度影响

1. **直流/交流电流放大系数**：$\bar{\beta} = \dfrac{I_C - I_{CEO}}{I_B} \approx \dfrac{I_C}{I_B}$，$\beta = \left.\dfrac{\Delta i_C}{\Delta i_B}\right|_{v_{CE}=\text{const}}$（工程中一般不严格区分 $\bar{\beta}$ 与 $\beta$）。
2. **极间反向电流**：$I_{CBO}$（发射极开路集电结反偏漏流）与穿透电流 $I_{CEO} = (1+\beta)I_{CBO}$。选用管子时 $I_{CEO}$ 越小，热稳定性越好。
3. **极限参数与安全工作区（SOA）**：
    - 集电极最大允许电流 $I_{CM}$、集电极最大允许耗散功率 $P_{CM} = I_C V_{CE}$、反向击穿电压 $V_{(BR)CEO} < V_{(BR)CBO}$ 及 $V_{(BR)EBO}$（发射结耐压最低，仅约 $5\text{--}6\,\mathrm{V}$）。
4. **温度对 BJT 参数及特性曲线的影响（极易引发热失控！）**：
    - 温度每升高 $10\,^\circ\mathrm{C}$，$I_{CBO}$ 约**增加一倍**；
    - 温度每升高 $1\,^\circ\mathrm{C}$，$\beta$ 约增大 $0.5\%\text{--}1\%$，且发射结导通压降 $V_{BE}$ 下降约 $2\text{--}2.5\,\mathrm{mV/^\circ C}$（输入特性左移）；
    - 综合结果：**输出特性曲线整体上移且间距拉大**，在固定偏置电路中导致 $I_{CQ}$ 急剧上升 → 管耗上升 → 结温进一步升高（正反馈热崩溃）！

<figure class="ed-figure" markdown="span">
  ![图 5-3 BJT 安全工作区（SOA）与温度升高对输出特性曲线的影响](../../assets/analog/ch05/c05-03-bjt-soa-temp.png)
  <figcaption>图 5-3 BJT 安全工作区限制边界（左：$I_{CM}, P_{CM}, V_{(BR)CEO}$）与温度升高导致输出特性曲线上移（右）</figcaption>
</figure>

| 典型型号（原书表 5.1.1） | 管型 | $V_{(BR)CBO}$ | $V_{(BR)CEO}$ | $V_{(BR)EBO}$ | $I_{CM}$ | $P_{CM}$ | $h_{fe}(\beta)$ | $V_{CES}$ |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **2N3904** | 硅 NPN | $60\,\mathrm{V}$ | $40\,\mathrm{V}$ | $6\,\mathrm{V}$ | $200\,\mathrm{mA}$ | $1.5\,\mathrm{W}$ | $100\text{--}400$ | $<0.3\,\mathrm{V}$ |
| **2N3906** | 硅 PNP | $-40\,\mathrm{V}$ | $-40\,\mathrm{V}$ | $-6\,\mathrm{V}$ | $-200\,\mathrm{mA}$ | $0.5\,\mathrm{W}$ | $100\text{--}300$ | $\lvert V_{CES}\rvert<0.2\,\mathrm{V}$ |
| **9013** | 硅 NPN | $45\,\mathrm{V}$ | $25\,\mathrm{V}$ | $5\,\mathrm{V}$ | $500\,\mathrm{mA}$ | $0.625\,\mathrm{W}$ | $64\text{--}300$ | $<0.6\,\mathrm{V}$ |
| **9018** | 硅 NPN（高频） | $30\,\mathrm{V}$ | $15\,\mathrm{V}$ | $5\,\mathrm{V}$ | $50\,\mathrm{mA}$ | $0.4\,\mathrm{W}$ | $28\text{--}198$ | $<0.5\,\mathrm{V}$ |

---

## 5.2 基本共射极（CE）放大电路与工作原理

1. **电路组成与元件作用**：
    - **$V_{BB}, R_b$**：保证发射结正偏（$V_{BEQ} > V_{\mathrm{on}}$）并提供合适的静态基极偏流 $I_{BQ}$；
    - **$V_{CC}$**：保证集电结反偏（$V_{CEQ} \ge V_{BEQ}$）并作为输出信号的能量来源；
    - **$R_c$**：集电极负载电阻，将受控变化的 $\Delta i_C$ 转换成输出电压 $\Delta v_{CE}(v_o) = -\Delta i_C R_c$（反相电压放大）。
2. **静态估算（直流通路）**：

    $$
    I_{BQ} = \frac{V_{BB} - V_{BEQ}}{R_b}, \qquad I_{CQ} = \beta I_{BQ} + I_{CEO} \approx \beta I_{BQ}, \qquad V_{CEQ} = V_{CC} - I_{CQ}R_c
    $$

    （实用单电源阻容耦合固定偏置电路中 $V_{BB}$ 由 $V_{CC}$ 替代，故 $I_{BQ} = \dfrac{V_{CC}-V_{BEQ}}{R_b}$；耦合电容 $C_1, C_2$ 起**隔直通交**作用，静态时两端分别充有直流电压 $V_{BEQ}$ 与 $V_{CEQ}$，使输入信号驮载于静态偏置之上，且负载 $R_L$ 上仅获纯交流输出。）
3. **判断任意 BJT 电路能否正常放大的两条黄金准则**：
    - **看直流通路**：能否建立合适静态工作点（发射结正偏、集电结反偏）；
    - **看交流通路**：输入交流信号能否顺利加到发射结，输出信号能否顺利传送至负载且不被直流源/旁路电容短地。

<figure class="ed-figure" markdown="span">
  ![图 5-4 基本共射极放大电路、直流通路、交流通路及实用阻容耦合共射电路](../../assets/analog/ch05/c05-04-basic-ce-dc-ac.png)
  <figcaption>图 5-4 基本共射放大电路（左一）、直流通路（左二）、交流通路（左三）与实用单电源阻容耦合共射电路（右）</figcaption>
</figure>

---

## 5.3 BJT 放大电路的分析方法

### 5.3.1 图解分析法（静态、动态、失真与交流负载线）

1. **静态与动态图解**：
    - **输入回路负载线**：$v_{BE} = V_{BB} - i_B R_b$，与输入特性交得静态 $(V_{BEQ}, I_{BQ})$；
    - **输出回路直流负载线**：$v_{CE} = V_{CC} - i_C R_c$，与 $i_B = I_{BQ}$ 曲线交得静态 $Q(V_{CEQ}, I_{CQ})$；
    - 动态加入正弦信号 $v_s = V_{sm}\sin\omega t$，输入负载线平行移动 $\pm V_{sm}$ 产生 $i_b$，进而在输出特性上沿直流负载线扫出反相放大的 $v_{ce}$ 波形。

<figure class="ed-figure" markdown="span">
  ![图 5-5 基本共射放大电路静态输入/输出图解与动态工作情况图解分析](../../assets/analog/ch05/c05-05-graphical-q-dyn.png)
  <figcaption>图 5-5 共射极放大电路图解分析：输入回路静图解（左）、输出回路直流负载线（中）与动态波形传递（右）</figcaption>
</figure>

2. **非线性失真对比与交流负载线**：
    - **饱和失真**（$Q$ 点过高，输出 $v_{ce}$ **负半周切底**）：由 $v_{CE}$ 跌入饱和区 $V_{CES}$ 引起。**消除方法**：增大 $R_b$ 或减小 $R_c$（或提高 $V_{CC}$）以降低 $Q$ 点。
    - **截止失真**（$Q$ 点过低，输出 $v_{ce}$ **正半周切顶**）：**首先在输入回路产生失真**（$v_{BE}$ 跌破死区电压导致 $i_B$ 削底）。**消除方法**：增大 $V_{BB}$（向上平移输入负载线）或减小 $R_b$（单电源固定偏置时）。
    - **阻容耦合交流负载线**：接入外接负载 $R_L$ 后，动态工作点沿**过 $Q$ 点、斜率为 $-\dfrac{1}{R_L'}$**（$R_L' = R_c \parallel R_L$）的直线运动，最大不失真输出电压幅度为：

        $$
        V_{om} = \min\Big(V_{CEQ} - V_{CES},\quad I_{CQ} R_L'\Big)
        $$

<figure class="ed-figure" markdown="span">
  ![图 5-6 共射放大电路饱和失真、截止失真波形与阻容耦合交流负载线](../../assets/analog/ch05/c05-06-distortion-acline.png)
  <figcaption>图 5-6 饱和失真（左上）、截止失真（右上）与阻容耦合共射放大电路交流负载线（下，斜率 $-1/(R_c\parallel R_L)$）</figcaption>
</figure>

---

### 5.3.2 BJT 的 H 参数小信号模型分析法

#### 1. H 参数全微分推导与物理意义

将共射组态下的 BJT 视为双口网络：$v_{BE} = f_1(i_B, v_{CE})$，$i_C = f_2(i_B, v_{CE})$。在静态工作点 $Q$ 处作小信号全微分：

$$
\begin{cases}
v_{be} = \left.\dfrac{\partial v_{BE}}{\partial i_B}\right|_{v_{CE}} i_b + \left.\dfrac{\partial v_{BE}}{\partial v_{CE}}\right|_{i_B} v_{ce} = h_{ie} i_b + h_{re} v_{ce} \\[8pt]
i_c = \left.\dfrac{\partial i_C}{\partial i_B}\right|_{v_{CE}} i_b + \left.\dfrac{\partial i_C}{\partial v_{CE}}\right|_{i_B} v_{ce} = h_{fe} i_b + h_{oe} v_{ce}
\end{cases}
$$

因四个参数量纲各不相同，称为**混合参数（H 参数）**：

- **$h_{ie} = r_{be}$**（电阻量纲，$\sim \mathrm{k\Omega}$）：共射输入电阻；
- **$h_{re}$**（无量纲，$\sim 10^{-4}$）：反向电压传输比，极小，通常忽略（$h_{re}\approx 0$）；
- **$h_{fe} = \beta$**（无量纲，$\sim 10^2$）：共射交流电流放大系数；
- **$h_{oe} = 1/r_{ce}$**（电导量纲，$r_{ce}\sim 10^4\text{--}10^5\,\Omega$）：共射输出电导，常规负载 $R_c \ll r_{ce}$ 时可忽略（但在精确求含 $R_e$ 输出电阻或恒流源有源负载时必须保留 $r_{ce} \approx V_A / I_{CQ}$！）。

#### 2. 简化低频小信号模型与 $r_{be}$ 公式严格推导

忽略 $h_{re}$ 和 $h_{oe}$ 后，BJT 简化为经典**输入电阻 $r_{be}$ + 受控电流源 $\beta i_b$**（注意方向约束：$i_b$ 流入 $b$ 极时，$\beta i_b$ 必由 $c \to e$；PNP 管小信号模型结构与 NPN 完全一致！）。

**输入电阻 $r_{be}$ 的物理推导（康华光第 7 版 §5.3.2）**：
由图 5-7 右侧 BJT 发射结内部结构，基极引线至发射区之间包含**基区体电阻 $r_{bb'}$**（流过电流 $i_b$）与**正向偏置的发射结 $b'\text{-}e$ 动态电阻 $r_{b'e'}$**（流过电流 $i_e$，发射区体电阻极小可忽略）：

1. 发射结为正偏 PN 结，其大信号伏安方程满足指数律 $i_E \approx I_{ES} e^{v_{b'e}/V_T}$；在静态电流 $I_{EQ}$ 处求导得发射结微变电阻：

    $$
    r_{b'e'} = \left.\frac{\mathrm{d}v_{b'e}}{\mathrm{d}i_E}\right|_Q = \frac{V_T}{I_{EQ}} \qquad (\text{室温 } 300\,\mathrm{K}\text{ 时 } V_T \approx 26\,\mathrm{mV})
    $$

2. 对外加小信号增量电压 $v_{be}$ 列写回路电压方程，并利用放大区电流关系 $i_e = i_b + i_c = (1 + \beta) i_b$：

    $$
    v_{be} = i_b r_{bb'} + i_e r_{b'e'} = i_b r_{bb'} + (1 + \beta) i_b r_{b'e'} = \big[r_{bb'} + (1 + \beta) r_{b'e'}\big] i_b
    $$

3. 两边同除以 $i_b$，即得教材核心公式（记 $r_{b'e} = (1+\beta)r_{b'e'}$）：

    $$
    r_{be} = \frac{v_{be}}{i_b} = r_{bb'} + (1 + \beta)r_{b'e'} = r_{bb'} + (1 + \beta)\frac{V_T}{I_{EQ}} \approx 200\,\Omega + (1 + \beta)\frac{26\,\mathrm{mV}}{I_{EQ}\,(\mathrm{mA})}
    $$

    同时跨导 $g_m = \dfrac{i_c}{v_{b'e}} = \dfrac{\beta i_b}{(1+\beta)r_{b'e'} i_b} = \dfrac{\beta}{(1+\beta)V_T/I_{EQ}} = \dfrac{I_{CQ}}{V_T} \approx \dfrac{I_{CQ}\,(\mathrm{mA})}{26\,\mathrm{mV}}$。可见：**静态工作点 $I_{EQ}$ 越高，$r_{be}$ 越小、跨导 $g_m$ 越大**。

<figure class="ed-figure" markdown="span">
  ![图 5-7 BJT 完整 H 参数模型向简化低频小信号模型的演变及 rbe 内部电阻组成](../../assets/analog/ch05/c05-07-hparam-model.png)
  <figcaption>图 5-7 BJT 完整 H 参数模型 → 简化微变等效电路演变（左）及 $r_{be} = r_{bb'}+(1+\beta)r_{b'e'}$ 内部构成（右）</figcaption>
</figure>

#### 3. 基本共射极放大电路四步分析法

1. **求 $Q$ 点算 $r_{be}$**：由直流通路求 $I_{BQ}, I_{CQ}, I_{EQ}, V_{CEQ}$，计算 $r_{be}$；
2. **画交流通路** → **画微变等效电路**（用 $r_{be}$ 与 $\beta i_b$ 替代 BJT）；
3. **定量求解动态指标**（设 $R_L' = R_c \parallel R_L$）：

    $$
    A_v = \frac{\dot{V}_o}{\dot{V}_i} = -\frac{\beta R_L'}{r_{be}} = -\frac{\beta(R_c \parallel R_L)}{r_{be}}, \qquad R_i = R_b \parallel r_{be} \approx r_{be}, \qquad R_o = R_c
    $$

    $$
    A_{vs} = \frac{\dot{V}_o}{\dot{V}_s} = \frac{R_i}{R_s + R_i} A_v
    $$

<figure class="ed-figure" markdown="span">
  ![图 5-8 基本共射放大电路原电路、直流通路、交流通路与微变等效电路四步流程](../../assets/analog/ch05/c05-08-basic-ce-4steps.png)
  <figcaption>图 5-8 基本共射极放大电路分析标准四步法：原电路 → 直流通路 → 交流通路 → 微变等效电路</figcaption>
</figure>

---

## 5.4 BJT 放大电路静态工作点的稳定问题

固定偏置电路中 $I_{BQ}$ 恒定，一旦温度升高导致 $\beta\uparrow、I_{CEO}\uparrow、V_{BE}\downarrow$，就会引起 $I_{CQ}$ 剧烈上漂。稳定 $Q$ 点的核心思想是：**利用射极电阻 $R_e$ 引入直流电流负反馈，使温升时自动减小 $I_{BQ}$**。

### 5.4.1 基极分压式射极稳定偏置共射放大电路（最经典电路！）

1. **温度自稳定反馈机理**：

    $$
    T\uparrow \;\longrightarrow\; I_{CQ}\uparrow \;\longrightarrow\; I_{EQ}\uparrow \;\longrightarrow\; V_E = I_{EQ}R_e \uparrow \;\xrightarrow{V_B \text{ 基本恒定}}\; V_{BEQ} = V_B - V_E \downarrow \;\longrightarrow\; I_{BQ}\downarrow \;\longrightarrow\; I_{CQ}\downarrow
    $$

    **稳定条件（$V_B$ 与温度无关）**：流过分压电阻的电流 $I_1 \gg I_{BQ}$（工程取 $I_1 = (5\text{--}10)I_{BQ}$），且 $V_B \gg V_{BEQ}$（工程取 $V_B = 3\text{--}5\,\mathrm{V}$）。
2. **静态工作点精确推导与近似稳定条件证明（戴维南等效法）**：
    将直流通路中基极左侧分压网络（$V_{CC}, R_{b1}, R_{b2}$）作戴维南等效：

    $$
    V_{BB} = \frac{R_{b2}}{R_{b1} + R_{b2}} V_{CC}, \qquad R_b = R_{b1} \parallel R_{b2}
    $$

    对基极-发射极回路列写 KVL：$V_{BB} = I_{BQ} R_b + V_{BEQ} + (1 + \beta)I_{BQ} R_e$，解得精确静态电流：

    $$
    I_{BQ} = \frac{V_{BB} - V_{BEQ}}{R_b + (1 + \beta)R_e}, \qquad I_{EQ} = (1 + \beta)I_{BQ} = \frac{V_{BB} - V_{BEQ}}{\dfrac{R_b}{1 + \beta} + R_e}
    $$

    由上式可见，要使 $I_{EQ}$（进而 $I_{CQ}$）基本不受温度引起的 $\beta$ 变化与 $V_{BEQ}$ 变化影响，必须同时满足两个定量条件：

    - **条件 ①** $R_b \ll (1 + \beta)R_e$（等价于流过分压电阻的电流 $I_1 \gg I_{BQ}$，工程取 $I_1 = (5\text{--}10)I_{BQ}$），此时 $V_{BQ} \approx V_{BB}$ 恒定，且 $\dfrac{R_b}{1+\beta}$ 可忽略；
    - **条件 ②** $V_{BQ} \gg V_{BEQ}$（工程取 $V_{BQ} = 3\text{--}5\,\mathrm{V}$），从而消除 $V_{BEQ}$ 温漂影响。

    满足上述两条件后即可简化估算：

    $$
    V_{BQ} \approx \frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC}, \qquad I_{CQ} \approx I_{EQ} = \frac{V_{BQ} - V_{BEQ}}{R_e}, \qquad I_{BQ} = \frac{I_{CQ}}{\beta}, \qquad V_{CEQ} \approx V_{CC} - I_{CQ}(R_c + R_e)
    $$

3. **动态指标完整推导（射极电阻 $R_e$ 无旁路电容时）**：
    - **电压增益 $A_v$**：在微变等效电路（图 5-9 下左）中，流过 $R_e$ 的电流为 $i_e = i_b + \beta i_b = (1+\beta)i_b$，列输入回路 KVL 与输出回路方程：

        $$
        v_i = i_b r_{be} + i_e R_e = \big[r_{be} + (1 + \beta)R_e\big] i_b, \qquad v_o = -\beta i_b (R_c \parallel R_L)
        $$

        两式相除即得：

        $$
        A_v = \frac{v_o}{v_i} = -\frac{\beta(R_c \parallel R_L)}{r_{be} + (1+\beta)R_e} \approx -\frac{R_c \parallel R_L}{R_e} \quad \big((1+\beta)R_e \gg r_{be}\text{ 时，增益稳定与 }\beta\text{ 无关！}\big)
        $$

    - **输入电阻 $R_i$**：从基极看入三极管的电阻 $R_i' = \dfrac{v_i}{i_b} = r_{be} + (1+\beta)R_e$（发射极电阻折合到基极放大了 $1+\beta$ 倍！），再并联偏置电阻得：

        $$
        R_i = R_{b1} \parallel R_{b2} \parallel \big[r_{be} + (1+\beta)R_e\big]
        $$

    - **输出电阻 $R_o$（计及 $r_{ce}$ 的加压求流法严格推导，图 5-9 下右）**：
        令 $v_s = 0$，记基极交流接地等效电阻 $R_s' = R_s \parallel R_{b1} \parallel R_{b2}$。从集电极施加测试电压 $v_t$、流入管子电流为 $i_c$（不含 $R_c$）：
    - 流过 $R_e$ 的电流为 $i_e = i_b + i_c$，而基极回路无独立源，由 $b\text{-}e$ 支路 KVL 得 $i_b(R_s' + r_{be}) + (i_b + i_c)R_e = 0$，解出：

        $$
        i_b = -\frac{R_e}{r_{be} + R_s' + R_e} i_c
        $$

    - 流过 $r_{ce}$ 的电流为 $i_c - \beta i_b$，于是 $v_t = (i_c - \beta i_b)r_{ce} + (i_b + i_c)R_e$；忽略远小于前项的 $(i_b+i_c)R_e$，代入 $i_b$ 即得：

        $$
        R_o' = \frac{v_t}{i_c} \approx r_{ce}\left(1 + \frac{\beta R_e}{r_{be} + R_s' + R_e}\right) \gg R_c \quad \Longrightarrow \quad R_o = R_c \parallel R_o' \approx R_c
        $$

    - **若并联射极旁路电容 $C_e$**：对直流开路保留稳压功能，对交流短路使 $R_e$ 退出交流通路，增益恢复至 $A_v = -\dfrac{\beta(R_c\parallel R_L)}{r_{be}}$，输入电阻退回 $R_i = R_{b1}\parallel R_{b2}\parallel r_{be}$。

<figure class="ed-figure" markdown="span">
  ![图 5-9 基极分压式射极稳定偏置共射电路、直流通路、小信号模型与含 rce 输出电阻电路](../../assets/analog/ch05/c05-09-divider-ce-full.png)
  <figcaption>图 5-9 基极分压式射极偏置共射放大电路：原电路与直流通路（上）、小信号模型与含 $r_{ce}$ 求 $R_o$ 等效电路（下）</figcaption>
</figure>

### 5.4.2 其他三种实用射极偏置拓扑

工程与集成电路中还常用**双电源阻容耦合**（$R_{e1}$ 不旁路控增益、$R_{e2}$ 并联 $C_e$ 稳静态）、**双电源直接耦合**（可放大直流/极低频信号）以及**恒流源射极偏置**（恒流源 $I_0$ 交流开路、$C_e$ 交流接地）：

<figure class="ed-figure" markdown="span">
  ![图 5-10 双电源阻容耦合、双电源直接耦合与恒流源射极偏置共射电路](../../assets/analog/ch05/c05-10-dual-supply-isrc-ce.png)
  <figcaption>图 5-10 射极偏置共射扩展拓扑：双电源阻容耦合（左）、双电源直接耦合（中）与恒流源射极偏置（右）</figcaption>
</figure>

---

## 5.5 共集电极（CC）与共基极（CB）放大电路及三种组态比较

### 5.5.1 共集电极放大电路（射极输出器 / 射极跟随器）

信号从基极输入、发射极输出，集电极直连 $+V_{CC}$ 为交流公共端（图 5-11）。

1. **静态分析**：由基极-发射极回路 KVL $V_{CC} = I_{BQ}R_b + V_{BEQ} + (1+\beta)I_{BQ}R_e$，解得：

    $$
    I_{BQ} = \frac{V_{CC}-V_{BEQ}}{R_b + (1+\beta)R_e}, \qquad I_{EQ} = (1+\beta)I_{BQ}, \qquad V_{CEQ} = V_{CC} - I_{EQ}R_e
    $$

2. **动态指标完整推导**（设交流等效负载 $R_L' = R_e \parallel R_L$，基极等效源电阻 $R_s' = R_s \parallel R_b$）：
    - **电压增益 $A_v$ 推导**：流过 $R_L'$ 的总交流电流为 $i_e = (1+\beta)i_b$，故：

        $$
        v_o = (1+\beta)i_b R_L', \qquad v_i = i_b r_{be} + v_o = \big[r_{be} + (1+\beta)R_L'\big] i_b
        $$

        两式相除得（同相，小于 1 但极其接近 1）：

        $$
        A_v = \frac{v_o}{v_i} = \frac{(1+\beta)R_L'}{r_{be} + (1+\beta)R_L'} \approx 1 \qquad (0 < A_v < 1)
        $$

    - **输入电阻 $R_i$ 推导**：从基极看入三极管的电阻 $R_i' = \dfrac{v_i}{i_b} = r_{be} + (1+\beta)R_L'$（将负载 $R_L'$ 放大 $1+\beta$ 倍反射至输入端），并联偏置电阻 $R_b$ 得：

        $$
        R_i = R_b \parallel \big[r_{be} + (1+\beta)R_L'\big]
        $$

    - **输出电阻 $R_o$ 严格推导（加压求流法，图 5-11 下右）**：
        令输入独立源 $v_s = 0$，移去负载 $R_L$，在发射极输出端加测试电压 $v_t$、流入总电流记为 $i_t$：
    - 基极回路总阻抗为 $R_s' + r_{be}$（其中 $R_s' = R_s \parallel R_b$），因电压 $v_t$ 加在发射极，基极电流逆向流回地：

        $$
        i_b = -\frac{v_t}{r_{be} + R_s'}
        $$

    - 对发射极节点列写 KCL：$i_t + i_b + \beta i_b = \dfrac{v_t}{R_e}$，代入 $i_b$ 得：

        $$
        i_t = \frac{v_t}{R_e} - (1+\beta)i_b = v_t\left(\frac{1}{R_e} + \frac{1+\beta}{r_{be} + R_s'}\right)
        $$

    - 由此得输出电阻（将基极回路的 $r_{be}+R_s'$ **缩小 $1+\beta$ 倍**折合到发射极！）：

        $$
        R_o = \frac{v_t}{i_t} = R_e \parallel \frac{r_{be} + R_s'}{1 + \beta}, \qquad R_s' = R_s \parallel R_b
        $$

    - **核心价值（常考概念题）**：虽无电压放大（$A_v \lesssim 1$），但具有强大的**电流放大（$A_i \approx 1+\beta$）、功率放大和阻抗变换能力**——作输入级可减少对高内阻信号源的衰减，作输出级可强力驱动小阻值负载。

<figure class="ed-figure" markdown="span">
  ![图 5-11 共集电极（射极输出器）原电路、直流通路、小信号模型与求 Ro 等效电路](../../assets/analog/ch05/c05-11-cc-follower.png)
  <figcaption>图 5-11 共集电极放大电路（射极输出器）：原电路与直流通路（上）、小信号模型与求 $R_o$ 等效电路（下）</figcaption>
</figure>

---

### 5.5.2 共基极放大电路（CB）

信号从发射极输入、集电极输出，基极经大电容 $C_b$ 交流接地为公共端（图 5-12，直流通路与分压射极偏置共射完全相同），记 $R_L' = R_c \parallel R_L$：

1. **电压增益 $A_v$ 推导**：
    因基极交流接地（$v_b = 0$），发射极电位即输入电压 $v_i = v_e = -v_{be} = -i_b r_{be}$；输出电压 $v_o = -\beta i_b R_L'$，两式相除得（高增益且**同相**！）：

    $$
    A_v = \frac{v_o}{v_i} = \frac{-\beta i_b R_L'}{-i_b r_{be}} = \frac{\beta R_L'}{r_{be}} = \frac{\beta(R_c \parallel R_L)}{r_{be}} > 0
    $$

2. **输入电阻 $R_i$ 推导**：
    对发射极输入节点列写 KCL：输入信号电流 $i_i$ 一路经 $R_e$ 入地，另一路抵消流出发射极的 $i_e = (1+\beta)i_b$，即：

    $$
    i_i = \frac{v_i}{R_e} - (1+\beta)i_b \xrightarrow{i_b = -v_i / r_{be}} v_i\left(\frac{1}{R_e} + \frac{1+\beta}{r_{be}}\right)
    $$

    故输入电阻极小（呈现电流跟随特性 $A_i = \alpha \approx 1$，适合放大**电流信号源**）：

    $$
    R_i = \frac{v_i}{i_i} = R_e \parallel \frac{r_{be}}{1 + \beta} \approx \frac{r_{be}}{1 + \beta}
    $$

3. **输出电阻**：$R_o \approx R_c$（与共射相同，高频无密勒效应，宽带特性极佳）。

<figure class="ed-figure" markdown="span">
  ![图 5-12 共基极放大电路原电路、直流通路、交流通路与小信号等效电路](../../assets/analog/ch05/c05-12-cb-amplifier.png)
  <figcaption>图 5-12 共基极（CB）放大电路：原电路与直流通路（上）、交流通路与小信号等效电路（下）</figcaption>
</figure>

---

### 5.5.3 BJT 放大电路三种组态全面对比（原书表 5.2.1）

| 性能指标 | 共射极放大电路（CE） | 共集电极放大电路（CC） | 共基极放大电路（CB） |
| :--- | :---: | :---: | :---: |
| **原书电路图** | ![CE](../../assets/analog/ch05/img_521_ce.png) | ![CC](../../assets/analog/ch05/img_521_cc.png) | ![CB](../../assets/analog/ch05/img_521_cb.png) |
| **电压增益 $A_v$** | $-\dfrac{\beta R_L'}{r_{be}+(1+\beta)R_e}$（$R_L'=R_c\parallel R_L$） | $\dfrac{(1+\beta)R_L'}{r_{be}+(1+\beta)R_L'} \lesssim 1$（$R_L'=R_e\parallel R_L$） | $\dfrac{\beta R_L'}{r_{be}}$（$R_L'=R_c\parallel R_L$） |
| **相位关系** | **反相** | **同相** | **同相** |
| **最大电流增益 $A_i$** | $A_i \approx \beta$ | $A_i \approx 1+\beta$ | $A_i \approx \alpha < 1$ |
| **输入电阻 $R_i$** | $R_{b1}\parallel R_{b2}\parallel [r_{be}+(1+\beta)R_e]$（居中） | $R_b\parallel [r_{be}+(1+\beta)R_L']$（**最大**） | $R_e\parallel \dfrac{r_{be}}{1+\beta}$（**最小**） |
| **输出电阻 $R_o$** | $R_o \approx R_c$ | $\dfrac{r_{be}+R_s'}{1+\beta}\parallel R_e$（**最小**） | $R_o \approx R_c$ |
| **典型用途** | 多级放大电路的**中间级** | **输入级、输出级、缓冲级** | **高频或宽频带电路** |

---

## 5.6 FET 与 BJT 及其基本放大电路性能全面对比（原书表 5.3.1 & 5.3.2）

### 5.6.1 增强型 NMOS 与 NPN 型 BJT 核心特性对照（表 5.3.1）

| 比较项目 | 增强型 NMOS 管 | NPN 型 BJT |
| :--- | :--- | :--- |
| **国标符号** | ![NMOS](../../assets/analog/ch05/img_531_mos.png) | ![BJT](../../assets/analog/ch05/img_531_bjt.png) |
| **放大区条件** | ① $v_{GS} \ge V_{TN}$；② $v_{DS} \ge v_{GS}-V_{TN}$ | ① 发射结正偏 $v_{BE} \ge V_{\mathrm{on}}$；② 集电结反偏 $v_{BC}\le 0$ |
| **控制机理与大信号方程** | 电压控制电流（平方律）：$i_D = K_n(v_{GS}-V_{TN})^2(1+\lambda v_{DS})$，$i_G=0$ | 电流控制电流（指数律，跨导更大）：$i_E \approx I_{ES}e^{v_{BE}/V_T}$，$i_C=\beta i_B$ |
| **简化低频小信号模型** | ![MOS模型](../../assets/analog/ch05/img_531_mosmodel.png) | ![BJT模型](../../assets/analog/ch05/img_531_bjtmodel.png) |
| **跨导 $g_m$** | $g_m = 2K_n(V_{GSQ}-V_{TN}) = 2\sqrt{K_n I_{DQ}}$（与宽长比 $W/L$ 有关） | $g_m = \dfrac{I_{CQ}}{V_T} \approx \dfrac{I_{CQ}\,(\mathrm{mA})}{26\,\mathrm{mV}}$（仅与 $I_{CQ}$ 有关，同电流下显著大于 MOS） |
| **输入电阻** | $r_{gs} \to \infty$ | $r_{be} = r_{bb'} + (1+\beta)\dfrac{26\,\mathrm{mV}}{I_{EQ}} \approx \dfrac{\beta}{g_m}$ |
| **输出电阻** | $r_{ds} \approx \dfrac{1}{\lambda I_{DQ}} = \dfrac{V_A}{I_{DQ}}$ | $r_{ce} \approx \dfrac{V_A}{I_{CQ}}$（BJT 的 $V_A$ 通常大于 MOS，故 $r_{ce}$ 更大） |

### 5.6.2 通用三大放大组态统一视角（表 5.3.2）

| 通用组态 | 反相电压放大电路 | 电压跟随器 | 电流跟随器 |
| :--- | :---: | :---: | :---: |
| **通用示意图** | ![反相](../../assets/analog/ch05/img_532_inv.png) | ![电压跟随](../../assets/analog/ch05/img_532_vf.png) | ![电流跟随](../../assets/analog/ch05/img_532_cf.png) |
| **对应电路** | 共源极（CS）/ 共射极（CE） | 共漏极（CD）/ 共集电极（CC） | 共栅极（CG）/ 共基极（CB） |
| **本质特征** | 反相、$\lvert A_v\rvert \gg 1$ | 同相、$A_v \approx 1$、高 $R_i$ 低 $R_o$ | 同相、$i_o \approx i_i$、低 $R_i$ 宽频带 |

---

## 5.7 多级放大与组合放大电路

### 5.7.1 经典两级阻容耦合（CE + CC）阻抗匹配实例

如下两级电路（$\beta_1=\beta_2=40,\ r_{be1}=1.4\,\mathrm{k\Omega},\ r_{be2}=0.9\,\mathrm{k\Omega}$），对比负载 $R_L=1\,\mathrm{k\Omega}$ 接在 A 点（单级共射直接带载）与接在 B 点（经射极跟随器带载）：

- **直接接 A 点**：$R_{L1}' = R_{c1}\parallel R_L = 10\parallel 1 = 0.91\,\mathrm{k\Omega}$，总增益仅为 $A_v = -\dfrac{40\times 0.91}{1.4 + 41\times 0.39} \approx \mathbf{-2.09}$；
- **接在 B 点（加入 CC 级）**：后级输入电阻 $R_{i2} = R_{b2}\parallel [r_{be2}+(1+\beta_2)(R_{e2}\parallel R_L)]$ 大幅减轻前级负载效应，使 $R_{L1}' = 7.8\,\mathrm{k\Omega}$、$A_{v1} = -18$、$A_{v2} = 0.97$，总增益暴增至 $A_v = A_{v1}A_{v2} = \mathbf{-17.5}$（提升 **8.4 倍**！）。

<figure class="ed-figure" markdown="span">
  ![图 5-13 两级阻容耦合共射-共集（CE-CC）阻抗匹配经典例题电路](../../assets/analog/ch05/c05-13-multistage-ce-cc.png)
  <figcaption>图 5-13 两级阻容耦合共射-共集（CE-CC）电路：对比负载接 A 点（增益 -2.09）与接 B 点（增益 -17.5）的阻抗变换效果</figcaption>
</figure>

### 5.7.2 共射—共基（CE-CB，Cascode）组合放大电路

第一级 $T_1$ 为共射，负载为第二级 $T_2$（共基）极低的输入电阻 $R_{L1}' = \dfrac{r_{be2}}{1+\beta_2}$，故：

$$
A_{v1} = -\frac{\beta_1 R_{L1}'}{r_{be1}} = -\frac{\beta_1 r_{be2}}{(1+\beta_2)r_{be1}} \approx -1, \qquad A_{v2} = \frac{\beta_2(R_{c2}\parallel R_L)}{r_{be2}}
$$

$$
A_v = A_{v1}A_{v2} \approx -\frac{\beta_1(R_{c2}\parallel R_L)}{r_{be1}}, \qquad R_i = R_{b11}\parallel R_{b21}\parallel r_{be1}, \qquad R_o \approx R_{c2}
$$

兼具**共射的高电压增益**与**共基的极佳高频响应**（$A_{v1}\approx -1$ 彻底消除密勒电容倍增）。若将 $T_1$ 换为 MOSFET（共源）、$T_2$ 保持 BJT（共基），即构成 **CS-CB BiCMOS Cascode**，同时拥有高输入阻抗与高跨导宽带优势。

<figure class="ed-figure" markdown="span">
  ![图 5-14 共射-共基（CE-CB）组合放大电路原电路与交流通路](../../assets/analog/ch05/c05-14-ce-cb-cascode.png)
  <figcaption>图 5-14 共射-共基（CE-CB Cascode）组合放大电路原电路（左）与交流通路（右）</figcaption>
</figure>

### 5.7.3 共集—共集（CC-CC，达林顿复合管）与四种复合管接法

将两只 BJT 复合连接可构成等效高 $\beta$ 复合管（总管型由**前级管 $T_1$ 的类型**决定！）。以 NPN+NPN 同型复合管为例严格推导其等效参数：

1. **等效电流放大系数 $\beta_{\mathrm{eq}}$**：$T_1$ 的发射极电流全部注入 $T_2$ 的基极，即 $i_{b2} = i_{e1} = (1+\beta_1)i_{b1}$，总集电极电流为：

    $$
    i_c = i_{c1} + i_{c2} = \beta_1 i_{b1} + \beta_2 i_{b2} = \beta_1 i_{b1} + \beta_2(1 + \beta_1)i_{b1} = (\beta_1 + \beta_2 + \beta_1\beta_2) i_{b1}
    $$

    $$
    \Longrightarrow \quad \beta_{\mathrm{eq}} = \frac{i_c}{i_{b1}} = \beta_1 + \beta_2 + \beta_1\beta_2 \approx \beta_1\beta_2 \quad (\text{可达数千至上万！})
    $$

2. **等效输入电阻 $r_{be\mathrm{eq}}$**：复合管基-射间总小信号压降 $v_{be} = v_{be1} + v_{be2} = i_{b1}r_{be1} + i_{b2}r_{be2} = \big[r_{be1} + (1+\beta_1)r_{be2}\big] i_{b1}$，故：

    $$
    r_{be\mathrm{eq}} = \frac{v_{be}}{i_{b1}} = r_{be1} + (1+\beta_1)r_{be2}
    $$

3. **同型复合 vs 异型复合**：
    - **同型复合（NPN+NPN 或 PNP+PNP）**：导通压降翻倍 $V_{BE\mathrm{eq}} = V_{BE1}+V_{BE2}\approx 1.4\,\mathrm{V}$；
    - **异型复合（PNP+NPN 或 NPN+PNP，即 Sziklai 互补复合管）**：导通压降仅需单管压降 $V_{BE\mathrm{eq}} \approx 0.7\,\mathrm{V}$，极常用于互补对称功放输出级！

<figure class="ed-figure" markdown="span">
  ![图 5-15 达林顿（CC-CC）放大电路及四种复合管接法全图](../../assets/analog/ch05/c05-15-darlington-4types.png)
  <figcaption>图 5-15 共集-共集（CC-CC）达林顿放大电路（上）及同型/异型四种复合管等效接法（下）</figcaption>
</figure>

---

## 常见疑难问题解答（辅导书精粹）

<figure class="ed-figure" markdown="span">
  ![图 5-16 辅导书原图：判断 BJT 电路有无放大作用的正确示例（上）与两种电容短路反例（下）](../../assets/analog/guide/g05-01-bjt-qa.png)
  <figcaption>图 5-16 辅导书原图：NPN/PNP 共射极正常放大电路（上，图 5.2.1）与输入/输出被电容短路的无放大作用反例（下，图 5.2.2）</figcaption>
</figure>

### Q1：如何“三步秒判”一个 BJT 电路究竟有没有交流放大作用？
1. **看直流电源极性与管型是否匹配（图 5-16 上）**：NPN 管配 $+V_{CC}$、PNP 管配 $-V_{CC}$（或发射极接高电位），保证**发射结正偏、集电结反偏**。
2. **看静态工作点 $Q$ 是否合适**：偏置电阻与电源配合须使三极管在整个信号周期内稳定处于放大区（既不截止也不饱和）。
3. **看交流信号通道是否畅通（图 5-16 下反例）**：图 5.2.2a 中 $C_1$ 将输入信号 $v_i$ 直接对交流地（$-V_{CC}$）短路，发射结得不到信号电压；图 5.2.2b 中 $C_2$ 将集电极对交流地短路，输出 $v_o = 0$，二者均无放大作用！

### Q2：为何盲目增大 $R_c$ 或选用超高 $\beta$ 管并不能有效提高共射极电压增益 $|A_v|$？
由 $A_v = -\dfrac{\beta(R_c \parallel R_L)}{r_{be}}$ 与 $r_{be} = 200\,\Omega + (1+\beta)\dfrac{26\,\text{mV}}{I_{EQ}(\text{mA})}$：

- **增大 $R_c$**：一方面增大输出电阻 $R_o \approx R_c$（带载能力变差），且当 $R_c \gg R_L$ 时 $R_c \parallel R_L \approx R_L$ 几乎不再增长；另一方面 $V_{CEQ} = V_{CC} - I_{CQ}R_c$ 急剧下降，极易引发**饱和失真**。
- **盲目增大 $\beta$**：当 $(1+\beta)\dfrac{26\,\text{mV}}{I_{EQ}} \gg 200\,\Omega$ 时，$r_{be}$ 与 $\beta$ 同步近似线性增大，分子分母中的 $\beta$ **几乎完全约掉**：

    $$
    A_v = -\frac{\beta(R_c \parallel R_L)}{r_{be}} \approx -\frac{\beta(R_c \parallel R_L)}{\beta \cdot \dfrac{26\,\text{mV}}{I_{EQ}}} = -\frac{I_{EQ}(R_c \parallel R_L)}{26\,\text{mV}} = -g_m(R_c \parallel R_L)
    $$

    因此，**工程上提高 $|A_v|$ 最有效的途径是适度增大静态电流 $I_{EQ}$**（直接增大跨导 $g_m$、减小 $r_{be}$），而非盲目追求超高 $\beta$！

### Q3：如何一眼辨别 FET / BJT 放大电路的三种组态？
按**交流信号输入电极与输出电极**唯一判定（剩余第三个电极即为交流公共端）：

| 组态 | FET（输入 / 输出） | BJT（输入 / 输出） | 核心特征速记 |
| :---: | :---: | :---: | :--- |
| **共源 / 共射** | $g$ 入 / $d$ 出 | $b$ 入 / $c$ 出 | 反相高电压增益、综合放大主力 |
| **共漏 / 共集** | $g$ 入 / $s$ 出 | $b$ 入 / $e$ 出 | 同相电压跟随（$A_v\approx 1$）、高 $R_i$ 低 $R_o$ |
| **共栅 / 共基** | $s$ 入 / $d$ 出 | $e$ 入 / $c$ 出 | 同相电流跟随（$A_i\approx 1$）、低 $R_i$ 极佳高频 |

## 经典习题与综合例题精解

<figure class="ed-figure" markdown="span">
  ![图 5-17 辅导书原图：第 5 章经典习题电路（题 5.4.6 双电源部分旁路、题 5.5.3 分相器、题 5.5.6 一路三态与题 5.7.3 CC-CB 组合电路）](../../assets/analog/guide/g05-02-bjt-ex.png)
  <figcaption>图 5-17 辅导书原图：双电源部分旁路共射（左上，题 5.4.6）、分相器双端输出（右上，题 5.5.3）、一电路三组态（左下，题 5.5.6）与 CC-CB 直耦组合放大（右下，题 5.7.3）</figcaption>
</figure>

??? example "题 5.4.6：双电源部分旁路射极偏置共射放大电路完整计算（高频压轴）"
    **题目**：如图 5-17（左上，图题 5.4.6），$V_{CC}=+15\,\text{V},\; -V_{EE}=-15\,\text{V},\; R_b=100\,\text{k}\Omega,\; R_c=R_L=10\,\text{k}\Omega,\; R_{e1}=160\,\Omega,\; R_{e2}=10\,\text{k}\Omega$，硅管 $\beta = 100,\; V_{BEQ}=0.7\,\text{V}$。求 $Q$ 点与 $A_v, R_i, R_o$。

    **解答**：

    1. **直流通路**（电容开路，发射极总电阻 $R_e = R_{e1} + R_{e2} = 10.16\,\text{k}\Omega$）：

        $$
        I_{BQ} = \frac{V_{EE} - V_{BEQ}}{R_b + (1+\beta)(R_{e1}+R_{e2})} = \frac{15 - 0.7}{100 + 101\times 10.16}\,\text{mA} \approx 12.7\,\mu\text{A}
        $$

        $$
        I_{CQ} = \beta I_{BQ} \approx \mathbf{1.27\,\text{mA}}, \qquad V_{CEQ} = (15 - (-15)) - I_{CQ}(R_c + R_{e1} + R_{e2}) \approx 30 - 1.27\times 20.16 = \mathbf{4.4\,\text{V}}
        $$

    2. **交流小信号分析**（$C_e$ 将 $R_{e2}$ 交流旁路，仅保留 $R_{e1} = 160\,\Omega$ 负反馈！）：
        - $r_{be} = 200 + 101\times \dfrac{26}{1.27} \approx 2.27\,\text{k}\Omega$；
        - 电压增益 $A_v = -\dfrac{\beta(R_c \parallel R_L)}{r_{be} + (1+\beta)R_{e1}} = -\dfrac{100\times 5}{2.27 + 101\times 0.16} \approx \mathbf{-27.13}$；
        - 输入电阻 $R_i = R_b \parallel [r_{be} + (1+\beta)R_{e1}] = 100 \parallel 18.43 \approx \mathbf{15.56\,\text{k}\Omega}$；输出电阻 $R_o \approx R_c = \mathbf{10\,\text{k}\Omega}$。

??? example "题 5.5.3：倒相器（分相器）双端输出同时求共射与共集动态指标"
    **题目**：如图 5-17（右上，图题 5.5.3），$V_{CC}=10\,\text{V},\; R_{b1}=20\,\text{k}\Omega,\; R_{b2}=15\,\text{k}\Omega,\; R_c=R_e=2\,\text{k}\Omega,\; R_{si}=2\,\text{k}\Omega,\; \beta=100$。求 $Q$ 点、$R_i$、两路源电压增益 $A_{vs1}=v_{o1}/v_s, A_{vs2}=v_{o2}/v_s$ 及输出电阻 $R_{o1}, R_{o2}$。

    **解答**：

    1. **静态**：$V_{BQ} \approx \dfrac{15}{20+15}\times 10 \approx 4.3\,\text{V}$，$I_{EQ} \approx I_{CQ} = \dfrac{4.3-0.7}{2} = \mathbf{1.8\,\text{mA}}$，$V_{CEQ} = 10 - 1.8\times (2+2) = \mathbf{2.8\,\text{V}}$；
    2. **动态参数**：$r_{be} = 200 + 101\times \dfrac{26}{1.8} \approx 1.66\,\text{k}\Omega$，$R_i = R_{b1}\parallel R_{b2}\parallel [r_{be} + (1+\beta)R_e] = 8.57\parallel 203.7 \approx \mathbf{8.2\,\text{k}\Omega}$；
    3. **双路输出增益（集电极反相、发射极同相，幅值近相等！）**：

        $$
        A_{vs1} = \frac{-\beta R_c}{r_{be} + (1+\beta)R_e}\cdot\frac{R_i}{R_{si}+R_i} = \frac{-200}{203.7}\times \frac{8.2}{10.2} \approx \mathbf{-0.79}
        $$

        $$
        A_{vs2} = \frac{(1+\beta)R_e}{r_{be} + (1+\beta)R_e}\cdot\frac{R_i}{R_{si}+R_i} = \frac{202}{203.7}\times \frac{8.2}{10.2} \approx \mathbf{+0.80}
        $$

    4. **双路输出电阻**：$R_{o1} \approx R_c = \mathbf{2\,\text{k}\Omega}$；$R_{o2} = R_e \parallel \dfrac{r_{be} + (R_{b1}\parallel R_{b2}\parallel R_{si})}{1+\beta} = 2000\parallel \dfrac{1660 + 1620}{101} \approx \mathbf{32\,\Omega}$。

??? example "题 5.5.6：一电路随接法变身 CE / CB / CC 三大组态（考研神题！）"
    **题目**：如图 5-17（左下，图题 5.5.6），恒流源偏置 $I_E = 1\,\text{mA},\; \beta=100,\; V_{BEQ}=0.7\,\text{V},\; R=10\,\text{k}\Omega,\; R_c=8\,\text{k}\Omega$。（1）求各极静态电位及 $r_{be}$；（2）若 $Z$ 接地、$X$ 接信号源（$R_{si}=10\,\text{k}\Omega$）、$Y$ 接 $R_L=10\,\text{k}\Omega$，求 $A_{vs}$；（3）若 $X$ 接地、$Z$ 接信号源（$R_{si}=200\,\Omega$）、$Y$ 接 $R_L=10\,\text{k}\Omega$，求 $A_{vs}$；（4）若 $Y$ 接地、$X$ 接信号源（$R_{si}=100\,\Omega$）、$Z$ 接 $R_L=1\,\text{k}\Omega$，求 $A_{vs}$。

    **解答**：

    1. **静态（恒流源锁死 $I_E = 1\,\text{mA}$）**：$V_{BQ} = -I_{BQ}R = -\dfrac{1\,\text{mA}}{101}\times 10\,\text{k}\Omega \approx -0.1\,\text{V}$，$V_{EQ} = -0.8\,\text{V}$，$V_{CQ} = 10 - 1\times 8 = 2\,\text{V}$；$r_{be} = 200 + 101\times 26 = \mathbf{2.83\,\text{k}\Omega}$。
    2. **$Z$ 接地（共射 CE）**：$R_i = R\parallel r_{be} = 10\parallel 2.83 = 2.21\,\text{k}\Omega$，$R_L' = 8\parallel 10 = 4.44\,\text{k}\Omega$：

        $$
        A_{vs} = -\frac{\beta R_L'}{r_{be}}\cdot\frac{R_i}{R_{si}+R_i} = -\frac{100\times 4.44}{2.83}\times\frac{2.21}{12.21} \approx \mathbf{-28.4}
        $$

    3. **$X$ 接地（共基 CB）**：$R_i = \dfrac{r_{be}}{1+\beta} = 28\,\Omega$：

        $$
        A_{vs} = +\frac{\beta R_L'}{r_{be}}\cdot\frac{R_i}{R_{si}+R_i} = \frac{100\times 4.44}{2.83}\times\frac{28}{228} \approx \mathbf{+19.3}
        $$

    4. **$Y$ 接地（共集 CC）**：$R_i = R\parallel [r_{be}+(1+\beta)R_L] = 10\parallel 103.8 \approx 9.12\,\text{k}\Omega$：

        $$
        A_{vs} = \frac{(1+\beta)R_L}{r_{be}+(1+\beta)R_L}\cdot\frac{R_i}{R_{si}+R_i} = \frac{101}{103.8}\times\frac{9.12}{9.22} \approx \mathbf{+0.96}
        $$

??? example "题 5.7.3：直接耦合共集-共基（CC-CB）组合放大电路（差分原型）"
    **题目**：如图 5-17（右下，图题 5.7.3），两管对称 $\beta_1=\beta_2=50,\; V_{BEQ}=0.7\,\text{V}$，电源 $\pm 6\,\text{V}$，$R_c=2.2\,\text{k}\Omega,\; R_e=2\,\text{k}\Omega$。判断组态并求静态工作点与 $A_v, R_i, R_o$。

    **解答**：

    1. **组态判别（图解 5.7.3）**：$T_1$ 集电极接 $+6\,\text{V}$（交流地）、基极入发射极出 $\Rightarrow$ **共集（CC）**；$T_2$ 基极接地、发射极入集电极出 $\Rightarrow$ **共基（CB）**！这正是第 7 章单端输入单端输出差分放大电路的本质结构！
    2. **静态**：$V_{EQ} = -0.7\,\text{V}$，$I_{Re} = \dfrac{-0.7 - (-6)}{2\,\text{k}\Omega} = 2.65\,\text{mA}$，两管平分电流 $I_{CQ1} = I_{CQ2} \approx \mathbf{1.33\,\text{mA}}$，$V_{CEQ1} = 6 - (-0.7) = 6.7\,\text{V}$，$V_{CEQ2} = 6 - 1.33\times 2.2 - (-0.7) \approx 3.8\,\text{V}$。
    3. **动态**：$r_{be1} = r_{be2} = 200 + 51\times \dfrac{26}{1.33} \approx 1.2\,\text{k}\Omega$；$T_2$ 的共基输入电阻 $R_{i2} = \dfrac{r_{be2}}{1+\beta_2}$ 作为 $T_1$ 的射极负载（与 $R_e$ 并联后约等于 $R_{i2}$）：

        $$
        R_i = r_{be1} + (1+\beta_1)\left(R_e \parallel \frac{r_{be2}}{1+\beta_2}\right) \approx r_{be1} + r_{be2} = \mathbf{2.4\,\text{k}\Omega}
        $$

        $$
        A_{v1} \approx \frac{r_{be2}}{r_{be1}+r_{be2}} = 0.5, \qquad A_{v2} = \frac{\beta_2 R_c}{r_{be2}} \approx 92 \implies A_v = A_{v1}A_{v2} \approx \mathbf{+46}, \qquad R_o \approx R_c = \mathbf{2.2\,\text{k}\Omega}
        $$

---

## 本章核心公式速查

| 物理量 / 指标 | 核心公式 | 关键要点 |
| :--- | :--- | :--- |
| **电流分配关系** | $I_E = I_B + I_C,\quad I_C = \beta I_B + I_{CEO},\quad I_{CEO} = (1+\beta)I_{CBO}$ | $\beta = \dfrac{\alpha}{1-\alpha}$，放大区 $i_C = \beta i_B$ |
| **低频输入电阻 $r_{be}$** | $r_{be} = r_{bb'} + (1+\beta)\dfrac{V_T}{I_{EQ}} \approx 200\,\Omega + (1+\beta)\dfrac{26\,\mathrm{mV}}{I_{EQ}\,(\mathrm{mA})}$ | $I_{EQ}$ 越大，$r_{be}$ 越小 |
| **分压射极偏置 $Q$ 点** | $V_{BQ}\approx\dfrac{R_{b2}}{R_{b1}+R_{b2}}V_{CC},\ I_{CQ}\approx\dfrac{V_{BQ}-V_{BEQ}}{R_e},\ V_{CEQ}\approx V_{CC}-I_{CQ}(R_c+R_e)$ | 须满足 $I_1=(5\text{--}10)I_{BQ},\ V_{BQ}\gg V_{BEQ}$ |
| **共射（带 $R_e$）指标** | $A_v = -\dfrac{\beta R_L'}{r_{be}+(1+\beta)R_e},\ R_i = R_{b1}\parallel R_{b2}\parallel[r_{be}+(1+\beta)R_e],\ R_o\approx R_c$ | 并联 $C_e$ 时去掉 $(1+\beta)R_e$ 项 |
| **共集（CC）指标** | $A_v = \dfrac{(1+\beta)R_L'}{r_{be}+(1+\beta)R_L'},\ R_i = R_b\parallel[r_{be}+(1+\beta)R_L'],\ R_o = R_e\parallel\dfrac{r_{be}+R_s'}{1+\beta}$ | 同相跟随，$R_i$ 最大、$R_o$ 最小 |
| **共基（CB）指标** | $A_v = \dfrac{\beta R_L'}{r_{be}},\ R_i = R_e\parallel\dfrac{r_{be}}{1+\beta},\ R_o \approx R_c$ | 同相高增益、电流跟随、高频最优 |
| **最大不失真摆幅** | $V_{om} = \min\big(V_{CEQ}-V_{CES},\ I_{CQ}R_L'\big)$ | $R_L' = R_c\parallel R_L$ 为交流等效负载 |
| **达林顿复合管** | $\beta_{\mathrm{eq}} \approx \beta_1\beta_2,\quad r_{be\mathrm{eq}} = r_{be1}+(1+\beta_1)r_{be2}$ | 复合管总极性取决于第一管 $T_1$ |
