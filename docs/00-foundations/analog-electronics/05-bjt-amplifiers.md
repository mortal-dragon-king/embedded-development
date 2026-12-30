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

**必须熟记的电流分配核心方程**（不论何种组态均严格成立）：
$$I_E = I_B + I_C$$
$$I_C = \alpha I_E + I_{CBO} \qquad \left(\alpha = \frac{I_{CN}}{I_E} \approx 0.90\text{--}0.998\text{，共基电流放大系数}\right)$$
$$I_C = \beta I_B + I_{CEO} \approx \beta I_B, \qquad I_E = (1+\beta)I_B + I_{CEO} \approx (1+\beta)I_B$$
其中共射电流放大系数 $\beta$ 与穿透电流 $I_{CEO}$ 满足：
$$\beta = \frac{\alpha}{1 - \alpha} \quad (\text{典型值 } 20\text{--}300), \qquad I_{CEO} = (1 + \beta)I_{CBO}$$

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
   $$I_{BQ} = \frac{V_{BB} - V_{BEQ}}{R_b}, \qquad I_{CQ} = \beta I_{BQ} + I_{CEO} \approx \beta I_{BQ}, \qquad V_{CEQ} = V_{CC} - I_{CQ}R_c$$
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
     $$V_{om} = \min\Big(V_{CEQ} - V_{CES},\quad I_{CQ} R_L'\Big)$$

<figure class="ed-figure" markdown="span">
  ![图 5-6 共射放大电路饱和失真、截止失真波形与阻容耦合交流负载线](../../assets/analog/ch05/c05-06-distortion-acline.png)
  <figcaption>图 5-6 饱和失真（左上）、截止失真（右上）与阻容耦合共射放大电路交流负载线（下，斜率 $-1/(R_c\parallel R_L)$）</figcaption>
</figure>

---

### 5.3.2 BJT 的 H 参数小信号模型分析法

#### 1. H 参数全微分推导与物理意义

将共射组态下的 BJT 视为双口网络：$v_{BE} = f_1(i_B, v_{CE})$，$i_C = f_2(i_B, v_{CE})$。在静态工作点 $Q$ 处作小信号全微分：
$$\begin{cases}
v_{be} = \left.\dfrac{\partial v_{BE}}{\partial i_B}\right|_{v_{CE}} i_b + \left.\dfrac{\partial v_{BE}}{\partial v_{CE}}\right|_{i_B} v_{ce} = h_{ie} i_b + h_{re} v_{ce} \\[8pt]
i_c = \left.\dfrac{\partial i_C}{\partial i_B}\right|_{v_{CE}} i_b + \left.\dfrac{\partial i_C}{\partial v_{CE}}\right|_{i_B} v_{ce} = h_{fe} i_b + h_{oe} v_{ce}
\end{cases}$$

因四个参数量纲各不相同，称为**混合参数（H 参数）**：
- **$h_{ie} = r_{be}$**（电阻量纲，$\sim \mathrm{k\Omega}$）：共射输入电阻；
- **$h_{re}$**（无量纲，$\sim 10^{-4}$）：反向电压传输比，极小，通常忽略（$h_{re}\approx 0$）；
- **$h_{fe} = \beta$**（无量纲，$\sim 10^2$）：共射交流电流放大系数；
- **$h_{oe} = 1/r_{ce}$**（电导量纲，$r_{ce}\sim 10^4\text{--}10^5\,\Omega$）：共射输出电导，常规负载 $R_c \ll r_{ce}$ 时可忽略（但在精确求含 $R_e$ 输出电阻或恒流源有源负载时必须保留 $r_{ce} \approx V_A / I_{CQ}$！）。

#### 2. 简化低频小信号模型与 $r_{be}$ 工程估算公式

忽略 $h_{re}$ 和 $h_{oe}$ 后，BJT 简化为经典**输入电阻 $r_{be}$ + 受控电流源 $\beta i_b$**（注意方向约束：$i_b$ 流入 $b$ 极时，$\beta i_b$ 必由 $c \to e$；PNP 管小信号模型结构与 NPN 完全一致！）：
$$r_{be} = r_{bb'} + (1 + \beta)r_{b'e'} = r_{bb'} + (1 + \beta)\frac{V_T}{I_{EQ}} \approx 200\,\Omega + (1 + \beta)\frac{26\,\mathrm{mV}}{I_{EQ}\,(\mathrm{mA})}$$
可见：**静态工作点 $I_{EQ}$ 越高，$r_{be}$ 越小**。

<figure class="ed-figure" markdown="span">
  ![图 5-7 BJT 完整 H 参数模型向简化低频小信号模型的演变及 rbe 内部电阻组成](../../assets/analog/ch05/c05-07-hparam-model.png)
  <figcaption>图 5-7 BJT 完整 H 参数模型 → 简化微变等效电路演变（左）及 $r_{be} = r_{bb'}+(1+\beta)r_{b'e'}$ 内部构成（右）</figcaption>
</figure>

#### 3. 基本共射极放大电路四步分析法

1. **求 $Q$ 点算 $r_{be}$**：由直流通路求 $I_{BQ}, I_{CQ}, I_{EQ}, V_{CEQ}$，计算 $r_{be}$；
2. **画交流通路** → **画微变等效电路**（用 $r_{be}$ 与 $\beta i_b$ 替代 BJT）；
3. **定量求解动态指标**（设 $R_L' = R_c \parallel R_L$）：
   $$A_v = \frac{\dot{V}_o}{\dot{V}_i} = -\frac{\beta R_L'}{r_{be}} = -\frac{\beta(R_c \parallel R_L)}{r_{be}}, \qquad R_i = R_b \parallel r_{be} \approx r_{be}, \qquad R_o = R_c$$
   $$A_{vs} = \frac{\dot{V}_o}{\dot{V}_s} = \frac{R_i}{R_s + R_i} A_v$$

<figure class="ed-figure" markdown="span">
  ![图 5-8 基本共射放大电路原电路、直流通路、交流通路与微变等效电路四步流程](../../assets/analog/ch05/c05-08-basic-ce-4steps.png)
  <figcaption>图 5-8 基本共射极放大电路分析标准四步法：原电路 → 直流通路 → 交流通路 → 微变等效电路</figcaption>
</figure>

---

## 5.4 BJT 放大电路静态工作点的稳定问题

固定偏置电路中 $I_{BQ}$ 恒定，一旦温度升高导致 $\beta\uparrow、I_{CEO}\uparrow、V_{BE}\downarrow$，就会引起 $I_{CQ}$ 剧烈上漂。稳定 $Q$ 点的核心思想是：**利用射极电阻 $R_e$ 引入直流电流负反馈，使温升时自动减小 $I_{BQ}$**。

### 5.4.1 基极分压式射极稳定偏置共射放大电路（最经典电路！）

1. **温度自稳定反馈机理**：
   $$T\uparrow \;\longrightarrow\; I_{CQ}\uparrow \;\longrightarrow\; I_{EQ}\uparrow \;\longrightarrow\; V_E = I_{EQ}R_e \uparrow \;\xrightarrow{V_B \text{ 基本恒定}}\; V_{BEQ} = V_B - V_E \downarrow \;\longrightarrow\; I_{BQ}\downarrow \;\longrightarrow\; I_{CQ}\downarrow$$
   **稳定条件（$V_B$ 与温度无关）**：流过分压电阻的电流 $I_1 \gg I_{BQ}$（工程取 $I_1 = (5\text{--}10)I_{BQ}$），且 $V_B \gg V_{BEQ}$（工程取 $V_B = 3\text{--}5\,\mathrm{V}$）。
2. **静态工作点估算（直流通路）**：
   $$V_{BQ} \approx \frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC}, \qquad I_{CQ} \approx I_{EQ} = \frac{V_{BQ} - V_{BEQ}}{R_e}, \qquad I_{BQ} = \frac{I_{CQ}}{\beta}, \qquad V_{CEQ} \approx V_{CC} - I_{CQ}(R_c + R_e)$$
3. **动态指标完整推导（射极电阻 $R_e$ 无旁路电容时）**：
   - 输入回路 $v_i = i_b r_{be} + i_e R_e = i_b\big[r_{be} + (1+\beta)R_e\big]$，输出 $v_o = -\beta i_b (R_c \parallel R_L)$：
     $$A_v = -\frac{\beta(R_c \parallel R_L)}{r_{be} + (1+\beta)R_e} \approx -\frac{R_c \parallel R_L}{R_e} \quad \big((1+\beta)R_e \gg r_{be}\text{ 时，增益稳定与 }\beta\text{ 无关！}\big)$$
   - **输入电阻显著提高**（发射极电阻折合到基极放大了 $1+\beta$ 倍！）：
     $$R_i = R_{b1} \parallel R_{b2} \parallel \big[r_{be} + (1+\beta)R_e\big]$$
   - **输出电阻（计及 $r_{ce}$ 的精确公式）**：设 $R_s' = R_s \parallel R_{b1} \parallel R_{b2}$，从集电极看入管子的输出电阻 $R_o'$ 为：
     $$R_o' = r_{ce}\left(1 + \frac{\beta R_e}{r_{be} + R_s' + R_e}\right) \gg R_c \quad \Longrightarrow \quad R_o = R_c \parallel R_o' \approx R_c$$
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

信号从基极输入、发射极输出，集电极直连 $+V_{CC}$ 为交流公共端：
1. **静态分析**：$I_{BQ} = \dfrac{V_{CC}-V_{BEQ}}{R_b + (1+\beta)R_e}$，$I_{EQ} = (1+\beta)I_{BQ}$，$V_{CEQ} = V_{CC} - I_{EQ}R_e$。
2. **动态指标**（设 $R_L' = R_e \parallel R_L$，$R_s' = R_s \parallel R_b$）：
   - **电压增益**（同相，小于 1 但极其接近 1）：
     $$A_v = \frac{(1+\beta)R_L'}{r_{be} + (1+\beta)R_L'} \approx 1 \quad (A_v < 1)$$
   - **输入电阻极大**（将负载 $R_L'$ 放大 $1+\beta$ 倍反射至输入端）：
     $$R_i = R_b \parallel \big[r_{be} + (1+\beta)R_L'\big]$$
   - **输出电阻极小**（加压求流法：将基极回路的 $r_{be}+R_s'$ 缩小 $1+\beta$ 倍折合到发射极！）：
     $$R_o = R_e \parallel \frac{r_{be} + R_s'}{1 + \beta}, \qquad R_s' = R_s \parallel R_b$$
   - **核心价值（常考概念题）**：虽无电压放大（$A_v \lesssim 1$），但具有强大的**电流放大（$A_i \approx 1+\beta$）、功率放大和阻抗变换能力**——作输入级可减少对高内阻信号源的衰减，作输出级可强力驱动小阻值负载。

<figure class="ed-figure" markdown="span">
  ![图 5-11 共集电极（射极输出器）原电路、直流通路、小信号模型与求 Ro 等效电路](../../assets/analog/ch05/c05-11-cc-follower.png)
  <figcaption>图 5-11 共集电极放大电路（射极输出器）：原电路与直流通路（上）、小信号模型与求 $R_o$ 等效电路（下）</figcaption>
</figure>

---

### 5.5.2 共基极放大电路（CB）

信号从发射极输入、集电极输出，基极经大电容 $C_b$ 交流接地为公共端（直流通路与分压射极偏置共射完全相同）：
1. **电压增益**（高增益且**同相**！$v_i = -i_b r_{be}$，$v_o = -\beta i_b R_L'$）：
   $$A_v = \frac{v_o}{v_i} = \frac{\beta R_L'}{r_{be}} = \frac{\beta(R_c \parallel R_L)}{r_{be}} > 0$$
2. **输入电阻极小**（电流跟随特性 $A_i = \alpha \approx 1$，适合放大**电流信号源**）：
   $$R_i = R_e \parallel \frac{r_{be}}{1 + \beta} \approx \frac{r_{be}}{1 + \beta}$$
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
$$A_{v1} = -\frac{\beta_1 R_{L1}'}{r_{be1}} = -\frac{\beta_1 r_{be2}}{(1+\beta_2)r_{be1}} \approx -1, \qquad A_{v2} = \frac{\beta_2(R_{c2}\parallel R_L)}{r_{be2}}$$
$$A_v = A_{v1}A_{v2} \approx -\frac{\beta_1(R_{c2}\parallel R_L)}{r_{be1}}, \qquad R_i = R_{b11}\parallel R_{b21}\parallel r_{be1}, \qquad R_o \approx R_{c2}$$
兼具**共射的高电压增益**与**共基的极佳高频响应**（$A_{v1}\approx -1$ 彻底消除密勒电容倍增）。若将 $T_1$ 换为 MOSFET（共源）、$T_2$ 保持 BJT（共基），即构成 **CS-CB BiCMOS Cascode**，同时拥有高输入阻抗与高跨导宽带优势。

<figure class="ed-figure" markdown="span">
  ![图 5-14 共射-共基（CE-CB）组合放大电路原电路与交流通路](../../assets/analog/ch05/c05-14-ce-cb-cascode.png)
  <figcaption>图 5-14 共射-共基（CE-CB Cascode）组合放大电路原电路（左）与交流通路（右）</figcaption>
</figure>

### 5.7.3 共集—共集（CC-CC，达林顿复合管）与四种复合管接法

将两只 BJT 复合连接可构成等效高 $\beta$ 复合管（总管型由**前级管 $T_1$ 的类型**决定！）：
- **等效电流放大系数**：$\beta_{\mathrm{eq}} = \beta_1 + \beta_2 + \beta_1\beta_2 \approx \beta_1\beta_2$（可达数千至上万！）；
- **等效输入电阻**：$r_{be\mathrm{eq}} = r_{be1} + (1+\beta_1)r_{be2}$；
- **同型复合（NPN+NPN 或 PNP+PNP）**：导通压降翻倍 $V_{BE\mathrm{eq}} = V_{BE1}+V_{BE2}\approx 1.4\,\mathrm{V}$；
- **异型复合（PNP+NPN 或 NPN+PNP，即 Sziklai 互补复合管）**：导通压降仅需单管压降 $V_{BE\mathrm{eq}} \approx 0.7\,\mathrm{V}$，极常用于互补对称功放输出级！

<figure class="ed-figure" markdown="span">
  ![图 5-15 达林顿（CC-CC）放大电路及四种复合管接法全图](../../assets/analog/ch05/c05-15-darlington-4types.png)
  <figcaption>图 5-15 共集-共集（CC-CC）达林顿放大电路（上）及同型/异型四种复合管等效接法（下）</figcaption>
</figure>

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
