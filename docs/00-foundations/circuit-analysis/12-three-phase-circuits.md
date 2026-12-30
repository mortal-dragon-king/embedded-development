# 第 12 章 三相电路分析

!!! note "教材原 PDF 缺页说明"
    本地《电路分析（第 2 版）》（张小梅、刘岚等编著）PDF 文件仅完整保留第 12 章首页（原书 p.306，含章导言及 12.1.1 对称三相电源开篇），**缺失原书 p.307–327**（涵盖 12.1 后续、12.2、12.3、12.4、12.5 及习题）。本笔记严格依据原书目录（p.VII–VIII）的完整章节结构，采用国内高校《电路》/《电路分析》标准体系与符号规范进行完整补全。

!!! abstract "本章定位与核心脉络"
    三相电路是由三个频率相同、幅值相等、相位互差 $120^\circ$ 的正弦电源供电的特殊正弦稳态电路，是现代电力系统发、输、配、用电的标准形式（相比单相制可节省输电导线材料、提供恒定无脉动的瞬时功率、使三相电机平稳运行）。

    **知识演进主线**：对称三相电源与 Y/$\triangle$ 接法（线量与相量间的 $\sqrt{3}$ 倍及 $\pm 30^\circ$ 关系）$\rightarrow$ 对称三相电路的单相等效计算（化三相为一相）$\rightarrow$ 不对称三相电路与中线作用（中性点位移电压）$\rightarrow$ 三相功率计算与二瓦计法测量。

---

## 12.1 三相电路的基本概念

### 12.1.1 对称三相电源

1. **定义与数学表示**
   由三相发电机定子上空间互隔 $120^\circ$ 的三个独立绕组（始端 $\mathrm{A, B, C}$，末端 $\mathrm{X, Y, Z}$）感应出频率相同、幅值相等、相位互差 $120^\circ$ 的三个正弦电压：

$$
\begin{cases}
u_A(t) = \sqrt{2}\,U_p \cos\omega t \\[2pt]
u_B(t) = \sqrt{2}\,U_p \cos(\omega t - 120^\circ) \\[2pt]
u_C(t) = \sqrt{2}\,U_p \cos(\omega t + 120^\circ)
\end{cases}
\qquad \Longleftrightarrow \qquad
\begin{cases}
\dot{U}_A = U_p \angle 0^\circ \\[2pt]
\dot{U}_B = U_p \angle -120^\circ \\[2pt]
\dot{U}_C = U_p \angle +120^\circ
\end{cases}
$$

2. **基本性质**
   - **对称和为零**：任意时刻瞬时值之和及相量之和均为零：

$$
u_A(t) + u_B(t) + u_C(t) = 0, \qquad \dot{U}_A + \dot{U}_B + \dot{U}_C = 0
$$

   - **相序**：各相依次达到最大值的先后顺序。$\mathrm{A \rightarrow B \rightarrow C \rightarrow A}$ 称为**正序（顺序）**（默认情况）；$\mathrm{A \rightarrow C \rightarrow B \rightarrow A}$ 称为**负序（逆序）**。
3. **电源的连接方式**
   - **星形（Y 形）连接**：将三绕组末端 $\mathrm{X, Y, Z}$ 连为一体作**中性点 $N$**，始端 $\mathrm{A, B, C}$ 引出端线（火线），由 $N$ 引出的线为**中线（零线）**。
   - **三角形（$\triangle$ 形）连接**：将三绕组首尾依次相连（$\mathrm{X}$ 接 $\mathrm{B}$、$\mathrm{Y}$ 接 $\mathrm{C}$、$\mathrm{Z}$ 接 $\mathrm{A}$）。因对称电源满足 $\dot{U}_A + \dot{U}_B + \dot{U}_C = 0$，闭合回路内空载环流为零；**严禁将任一相绕组反接**，否则回路电动势为 $2U_p$，将产生极大短路环流烧毁发电机。

### 12.1.2 三相负载

- **对称三相负载**：三相阻抗完全相同，即 $Z_A = Z_B = Z_C = Z = |Z|\angle\varphi$；否则为**不对称三相负载**。
- **连接方式**：同样分为 **Y 形（星形）** 与 **$\triangle$ 形（三角形）** 两种。
- **对称负载的 Y–$\triangle$ 等效互换**：

$$
Z_{\mathrm{Y}} = \frac{1}{3} Z_{\triangle} \qquad \Longleftrightarrow \qquad Z_{\triangle} = 3 Z_{\mathrm{Y}}
$$

- **同一组对称负载 $Z$ 接于同一线电压 $U_l$ 下的 Y 接与 $\triangle$ 接对比**：
  - 线电流关系：$I_{l\triangle} = 3 I_{l\mathrm{Y}}$；
  - 有功功率关系：$P_{\triangle} = 3 P_{\mathrm{Y}}$（工业三相异步电动机常用 **Y–$\triangle$ 降压起动**将起动电流降至 $1/3$）。

### 12.1.3 三相电路

<figure class="ed-figure" markdown="span">
  ![图 12-1 正序对称三相 Y 联结线电压与相电压相量关系（超前 30°）](../../assets/circuits/fig12-phasor-yd.svg)
  <figcaption>图 12-1 正序对称三相 Y 联结线电压与相电压相量关系（超前 30°）</figcaption>
</figure>

由三相电源、输电线和三相负载组成，按接法组合可分为 $\mathrm{Y/Y}$（含三相四线制 $\mathrm{Y_0/Y_0}$ 与三相三线制 $\mathrm{Y/Y}$）、$\mathrm{Y/\triangle}$、$\mathrm{\triangle/Y}$、$\mathrm{\triangle/\triangle}$。

- **线量与相量定义**：
  - **相电压 $\dot{U}_p$ / 相电流 $\dot{I}_p$**：每相电源或每相负载两端的电压与流过的电流；
  - **线电压 $\dot{U}_l$ / 线电流 $\dot{I}_l$**：任意两根端线之间的电压（$\dot{U}_{AB}, \dot{U}_{BC}, \dot{U}_{CA}$）与流过端线的电流（$\dot{I}_A, \dot{I}_B, \dot{I}_C$）。

**对称三相电路（正序 $\mathrm{A-B-C}$）Y 形与 $\triangle$ 形接法线/相量关系总表**：

| 接法 | 电压关系（模值） | 电压相位关系（正序） | 电流关系（模值） | 电流相位关系（正序） |
| :--- | :---: | :--- | :---: | :--- |
| **Y 形接法** | $U_l = \sqrt{3}\,U_p$ | 线电压**超前**对应相电压 $30^\circ$：$\dot{U}_{AB} = \sqrt{3}\,\dot{U}_A \angle +30^\circ$ | $I_l = I_p$ | 线电流与相电流**同相**：$\dot{I}_A = \dot{I}_{pA}$ |
| **$\triangle$ 形接法** | $U_l = U_p$ | 线电压与相电压**同相**：$\dot{U}_{AB} = \dot{U}_{pAB}$ | $I_l = \sqrt{3}\,I_p$ | 线电流**滞后**对应相电流 $30^\circ$：$\dot{I}_A = \sqrt{3}\,\dot{I}_{AB} \angle -30^\circ$ |

??? note "教材公式推导：对称正序 Y 接 $\sqrt{3}\angle +30^\circ$ 与 $\triangle$ 接 $\sqrt{3}\angle -30^\circ$ 的复数严格证明"
    1. **Y 形接法线电压推导**：设正序对称相电压 $\dot{U}_A = U_p\angle 0^\circ$、$\dot{U}_B = U_p\angle -120^\circ$、$\dot{U}_C = U_p\angle +120^\circ$。由 KVL 得线电压 $\dot{U}_{AB} = \dot{U}_A - \dot{U}_B$：

    $$
    \dot{U}_{AB} = U_p(1 - \mathrm{e}^{-\mathrm{j}120^\circ})
    = U_p\!\left[1 - \left(-\frac{1}{2} - \mathrm{j}\frac{\sqrt{3}}{2}\right)\right]
    = U_p\!\left(\frac{3}{2} + \mathrm{j}\frac{\sqrt{3}}{2}\right)
    = \sqrt{3}\,U_p\!\left(\frac{\sqrt{3}}{2} + \mathrm{j}\frac{1}{2}\right)
    = \sqrt{3}\,U_p\angle +30^\circ = \sqrt{3}\,\dot{U}_A\angle +30^\circ
    $$

    同理可得 $\dot{U}_{BC} = \sqrt{3}\,\dot{U}_B\angle +30^\circ$、$\dot{U}_{CA} = \sqrt{3}\,\dot{U}_C\angle +30^\circ$。

    2. **$\triangle$ 形接法线电流推导**：设对称 $\triangle$ 负载相电流 $\dot{I}_{AB} = I_p\angle\varphi_1$、$\dot{I}_{BC} = I_p\angle(\varphi_1 - 120^\circ)$、$\dot{I}_{CA} = I_p\angle(\varphi_1 + 120^\circ)$。在节点 A 列 KCL 得线电流 $\dot{I}_A = \dot{I}_{AB} - \dot{I}_{CA}$：

    $$
    \dot{I}_A = \dot{I}_{AB}\bigl(1 - \mathrm{e}^{+\mathrm{j}120^\circ}\bigr)
    = \dot{I}_{AB}\!\left[1 - \left(-\frac{1}{2} + \mathrm{j}\frac{\sqrt{3}}{2}\right)\right]
    = \dot{I}_{AB}\!\left(\frac{3}{2} - \mathrm{j}\frac{\sqrt{3}}{2}\right)
    = \sqrt{3}\,\dot{I}_{AB}\angle -30^\circ
    $$

    同理可得 $\dot{I}_B = \sqrt{3}\,\dot{I}_{BC}\angle -30^\circ$、$\dot{I}_C = \sqrt{3}\,\dot{I}_{CA}\angle -30^\circ$。

    3. **对称负载 Y–$\triangle$ 等效互换与降压起动证明**：同一组阻抗 $Z$ 接于同一线电压 $U_l$ 时，Y 接相电压 $U_{p\mathrm{Y}} = U_l/\sqrt{3}$，线电流 $I_{l\mathrm{Y}} = \dfrac{U_l}{\sqrt{3}|Z|}$；$\triangle$ 接相电压 $U_{p\triangle} = U_l$，相电流 $I_{p\triangle} = \dfrac{U_l}{|Z|}$，故线电流 $I_{l\triangle} = \sqrt{3}I_{p\triangle} = \dfrac{\sqrt{3}U_l}{|Z|} = 3 I_{l\mathrm{Y}}$。欲使二者端口外特性完全等效（$I_{l\mathrm{Y}} = I_{l\triangle}$），必须令 $\dfrac{U_l}{\sqrt{3}Z_{\mathrm{Y}}} = \dfrac{\sqrt{3}U_l}{Z_{\triangle}} \implies Z_{\mathrm{Y}} = \dfrac{1}{3}Z_{\triangle}$。

> 若相序变为**负序（$\mathrm{A-C-B}$）**，上述表中的 $+30^\circ$ 与 $-30^\circ$ 全部**反号**（Y 接变为线电压滞后相电压 $30^\circ$；$\triangle$ 接变为线电流超前相电流 $30^\circ$）。

---

## 12.2 对称三相电路的分析与计算

对称三相电路（电源对称、输电线阻抗对称、负载对称）的核心分析思想是**归结为一相计算法（单相等效法）**。

### 12.2.1 对称三相四线制（$\mathrm{Y_0/Y_0}$）系统的分析

<figure class="ed-figure" markdown="span">
  ![图 12-2 对称三相四线制 Y0/Y0 供电系统原理图](../../assets/circuits/fig12-three-phase-yy.svg)
  <figcaption>图 12-2 对称三相四线制 Y0/Y0 供电系统原理图</figcaption>
</figure>

设对称 Y 接电源（$\dot{U}_A, \dot{U}_B, \dot{U}_C$）经对称端线阻抗 $Z_l$ 及中线阻抗 $Z_N$ 接对称 Y 接负载 $Z$：

1. **中性点等电位**：由节点电压法得负载中性点 $N'$ 对电源中性点 $N$ 的电压：

$$
\dot{U}_{N'N} = \frac{\dfrac{\dot{U}_A}{Z + Z_l} + \dfrac{\dot{U}_B}{Z + Z_l} + \dfrac{\dot{U}_C}{Z + Z_l}}{\dfrac{3}{Z + Z_l} + \dfrac{1}{Z_N}} = \frac{\dot{U}_A + \dot{U}_B + \dot{U}_C}{3 + \dfrac{Z + Z_l}{Z_N}} = 0
$$

2. **中线无电流**：$\dot{I}_N = \dot{I}_A + \dot{I}_B + \dot{I}_C = \dfrac{\dot{U}_{N'N}}{Z_N} = 0$。因此无论中线存在与否、$Z_N$ 取何值，**$N'$ 与 $N$ 始终等电位，可视为直接用理想导线短接**。
3. **单相（A 相）独立求解**：

$$
\dot{I}_A = \frac{\dot{U}_A}{Z + Z_l}, \qquad \dot{U}_{A'N'} = Z\,\dot{I}_A
$$

4. **按对称性写出 B、C 相**（正序）：$\dot{I}_B = \dot{I}_A \angle -120^\circ$，$\dot{I}_C = \dot{I}_A \angle +120^\circ$，各相电压同理顺延 $\mp 120^\circ$。

### 12.2.2 复杂对称三相电路的分析

当电路包含 **$\triangle$ 接电源、$\triangle$ 接负载、输电线阻抗 $Z_l$ 或多组 Y/$\triangle$ 负载并联**时，统一按以下标准化流程化归为 $\mathrm{Y_0/Y_0}$ 单相电路：

1. **电源统一化 Y**：若电源为 $\triangle$ 接（已知线电压 $\dot{U}_{AB}$），等效为 Y 接电源，其 A 相电压为 $\dot{U}_A = \dfrac{\dot{U}_{AB}}{\sqrt{3}}\angle -30^\circ$（正序）；若有电源内阻 $Z_{S\triangle}$，化为 $Z_{S\mathrm{Y}} = Z_{S\triangle}/3$。
2. **负载统一化 Y**：将所有 $\triangle$ 接对称负载按 $Z_{\mathrm{Y}} = Z_{\triangle}/3$ 转换为等效 Y 接负载（多组并联负载化 Y 后直接在单相电路中并联）。
3. **取 A 相单相电路计算**：将电源与各负载的等效中性点 $N, N'$ 直接短接，画出仅含 $\dot{U}_A$、线阻抗 $Z_l$ 和 $Z_{\mathrm{Y}}$ 的 A 相回路，算出线电流 $\dot{I}_A$ 及负载端相电压 $\dot{U}_{A'N'}$。
4. **还原原始电路待求量**：
   - 端线电流 $\dot{I}_A$ 与线电压 $\dot{U}_{A'B'} = \sqrt{3}\,\dot{U}_{A'N'}\angle +30^\circ$ 与原电路完全一致；
   - 若原负载为 $\triangle$ 接，还原其相电流：$\dot{I}_{A'B'} = \dfrac{\dot{I}_A}{\sqrt{3}}\angle +30^\circ$（或直接 $\dot{I}_{A'B'} = \dfrac{\dot{U}_{A'B'}}{Z_{\triangle}}$）；
   - B、C 两相各量按对称性直接平移 $\mp 120^\circ$。

---

## 12.3 不对称三相电路概述

当三相负载阻抗不全相等（如照明用电分配不均、某相负载开路或短路）时，构成不对称三相电路。此时各相不再对称，**不能直接套用单相等效法**，需按一般正弦稳态电路方法（如节点电压法、回路法）求解。

**Y 形不对称负载的中性点位移公式**（设电源对称，不计端线阻抗时各相导纳为 $Y_A, Y_B, Y_C$，中线导纳为 $Y_N = 1/Z_N$）：

$$
\dot{U}_{N'N} = \frac{Y_A \dot{U}_A + Y_B \dot{U}_B + Y_C \dot{U}_C}{Y_A + Y_B + Y_C + Y_N}
$$

各相负载的实际相电压为：

$$
\dot{U}_{A'N'} = \dot{U}_A - \dot{U}_{N'N}, \qquad \dot{U}_{B'N'} = \dot{U}_B - \dot{U}_{N'N}, \qquad \dot{U}_{C'N'} = \dot{U}_C - \dot{U}_{N'N}
$$

| 运行工况 | 中性点位移 $\dot{U}_{N'N}$ | 各相负载电压与电流特征 | 工程意义与结论 |
| :--- | :--- | :--- | :--- |
| **$\mathrm{Y_0/Y_0}$ 且 $Z_N = 0$（理想中线）** | $\dot{U}_{N'N} = 0$ | $\dot{U}_{A'N'}=\dot{U}_A$ 等恒定不变；$\dot{I}_N = \dot{I}_A + \dot{I}_B + \dot{I}_C \ne 0$ | **各相完全独立互不影响**，保障不对称负载均工作于额定相电压 |
| **三相三线制（$Y_N = 0$）或中线断开** | $\dot{U}_{N'N} \ne 0$（中性点位移） | 阻抗大（轻载）相承受**过电压**（甚至接近线电压 $380\mathrm{V}$ 而烧毁），阻抗小（重载）相**欠电压** | **严重事故！** 低压三相四线制（$380\mathrm{V}/220\mathrm{V}$）**中线上严禁装设开关或熔断器**，且中线须有足够机械强度 |
| **$\triangle$ 形不对称负载（线阻为零）** | 无中性点 | 各相负载直接跨接于对称线电压上，各相电流互不影响，但线电流不对称 | $\dot{I}_A = \dot{I}_{AB} - \dot{I}_{CA}$ 需按相量逐一计算，不再满足 $I_l = \sqrt{3}I_p$ |

---

## 12.4 三相电路的功率及其测量

### 12.4.1 对称三相电路的功率

设对称三相负载每相阻抗角为 $\varphi$（即**相电压超前相电流的相位差**）：

1. **瞬时功率恒定不变**：

$$
p(t) = u_A i_A + u_B i_B + u_C i_C = 3 U_p I_p \cos\varphi = \sqrt{3}\,U_l I_l \cos\varphi = P \quad (\text{常数})
$$

   三相瞬时功率的二倍频脉动分量相互抵消，总瞬时功率恒等于总有功功率 $P$，这是三相电动机转矩平稳无振动的根本原因。

??? note "教材公式推导：对称三相瞬时功率恒定不变的严格三角证明"
    设对称三相每相负载电压与电流（相角差 $\varphi$）分别为：

    $$
    u_A = \sqrt{2}U_p\cos\omega t,\quad i_A = \sqrt{2}I_p\cos(\omega t - \varphi)
    $$

    B、C 相依次滞后 $120^\circ$ 和超前 $120^\circ$。由单相瞬时功率公式 $p_k(t) = U_p I_p\cos\varphi + U_p I_p\cos(2\omega t_k - \varphi)$，三相之和为：

    $$
    p(t) = 3 U_p I_p\cos\varphi + U_p I_p\Bigl[\cos(2\omega t - \varphi) + \cos(2\omega t - \varphi - 240^\circ) + \cos(2\omega t - \varphi + 240^\circ)\Bigr]
    $$

    令 $\alpha = 2\omega t - \varphi$，利用和差化积 $\cos(\alpha - 240^\circ) + \cos(\alpha + 240^\circ) = 2\cos\alpha\cos 240^\circ = 2\cos\alpha\left(-\dfrac{1}{2}\right) = -\cos\alpha$，方括号内三项恒为零！故：

    $$
    p(t) \equiv 3 U_p I_p\cos\varphi = P
    $$

    再代入 Y 接（$U_p = U_l/\sqrt{3}, I_p = I_l$）或 $\triangle$ 接（$U_p = U_l, I_p = I_l/\sqrt{3}$），均得 $3U_p I_p = \sqrt{3}U_l I_l$，故两种接法统一为 $P = \sqrt{3}U_l I_l\cos\varphi$。

2. **三相有功、无功、视在功率与复功率**（无论负载为 Y 接或 $\triangle$ 接，形式完全统一）：

$$
\begin{aligned}
P &= 3 U_p I_p \cos\varphi = \sqrt{3}\,U_l I_l \cos\varphi & (\text{W}) \\
Q &= 3 U_p I_p \sin\varphi = \sqrt{3}\,U_l I_l \sin\varphi & (\text{var}) \\
S &= \sqrt{P^2 + Q^2} = 3 U_p I_p = \sqrt{3}\,U_l I_l & (\text{VA}) \\
\tilde{S} &= P + \mathrm{j}Q = S\angle\varphi = 3\dot{U}_p \dot{I}_p^*
\end{aligned}
$$

> 对于**不对称三相电路**，总有功与总无功功率为三相代数和：$P = P_A + P_B + P_C$，$Q = Q_A + Q_B + Q_C$，而总视在功率 $S = \sqrt{P^2 + Q^2}$（一般不等于 $S_A + S_B + S_C$）。

### 12.4.2 三相电路的功率测量

| 测量方法 | 适用电路条件 | 接线方式与总有功功率公式 | 特点与限制 |
| :--- | :--- | :--- | :--- |
| **一瓦计法** | **对称**三相电路（需可引出中性点） | 测任一相功率 $P_1$，$P = 3 P_1$ | 最简单，但仅限对称负载且须接中性点 |
| **三瓦计法** | **三相四线制**（对称/不对称均可） | 三块功率表分别测 A、B、C 相，$P = P_1 + P_2 + P_3$ | 通用性强，但需接入中线 |
| **二瓦计法（两表法）** | **三相三线制**（对称/不对称、Y/$\triangle$ 接**均适用**） | 两电流线圈串入任意两根端线，两电压线圈公共端接第三根端线，$P = P_1 + P_2$ | 只需 $\dot{I}_A + \dot{I}_B + \dot{I}_C = 0$ 即可成立，工程最常用 |

**二瓦计法原理证明（三相三线制通用）**：
因 $\dot{I}_A + \dot{I}_B + \dot{I}_C = 0 \Rightarrow i_B = -(i_A + i_C)$，以 B 线为电压公共端、A/C 线串电流线圈时：

$$
p = u_A i_A + u_B i_B + u_C i_C = (u_A - u_B) i_A + (u_C - u_B) i_C = u_{AB} i_A + u_{CB} i_C
$$

取一个周期平均即得 $P = P_1 + P_2 = \operatorname{Re}(\dot{U}_{AB}\dot{I}_A^*) + \operatorname{Re}(\dot{U}_{CB}\dot{I}_C^*)$。

**对称三相三线制（正序 $\mathrm{A-B-C}$，A/C 线串电流线圈、B 线作电压公共端）的两表读数特征**：

$$
P_1 = U_l I_l \cos(\varphi + 30^\circ), \qquad P_2 = U_l I_l \cos(\varphi - 30^\circ)
$$

由此可同时求得总有功功率、总无功功率与负载功率因数角：

$$
P = P_1 + P_2 = \sqrt{3}\,U_l I_l \cos\varphi, \qquad Q = \sqrt{3}(P_2 - P_1) = \sqrt{3}\,U_l I_l \sin\varphi, \qquad \tan\varphi = \sqrt{3}\,\frac{P_2 - P_1}{P_2 + P_1}
$$

??? note "教材公式推导：对称二瓦计法 $P_1, P_2$ 夹角及 $Q = \sqrt{3}(P_2 - P_1)$ 严格证明"
    将对称负载等效为 Y 接，取 $\dot{U}_A = U_p\angle 0^\circ$，每相阻抗角为 $\varphi$，则三线电流为：

    $$
    \dot{I}_A = I_l\angle -\varphi, \qquad \dot{I}_B = I_l\angle(-120^\circ - \varphi), \qquad \dot{I}_C = I_l\angle(120^\circ - \varphi)
    $$

    正序线电压为 $\dot{U}_{AB} = U_l\angle 30^\circ$、$\dot{U}_{BC} = U_l\angle -90^\circ$，故 C 对 B 的电压 $\dot{U}_{CB} = -\dot{U}_{BC} = U_l\angle 90^\circ$。计算两表电压与电流相量夹角：

    - 表 1（承受 $\dot{U}_{AB}, \dot{I}_A$）：夹角 $\theta_1 = 30^\circ - (-\varphi) = \varphi + 30^\circ \implies P_1 = U_l I_l\cos(\varphi + 30^\circ)$；
    - 表 2（承受 $\dot{U}_{CB}, \dot{I}_C$）：夹角 $\theta_2 = 90^\circ - (120^\circ - \varphi) = \varphi - 30^\circ \implies P_2 = U_l I_l\cos(\varphi - 30^\circ)$。

    将两式相加与相减，利用余弦和差展开 $\cos(\varphi \mp 30^\circ) = \dfrac{\sqrt{3}}{2}\cos\varphi \pm \dfrac{1}{2}\sin\varphi$：

    $$
    P_1 + P_2 = U_l I_l\bigl[\cos(\varphi + 30^\circ) + \cos(\varphi - 30^\circ)\bigr] = \sqrt{3}\,U_l I_l\cos\varphi = P
    $$

    $$
    P_2 - P_1 = U_l I_l\bigl[\cos(\varphi - 30^\circ) - \cos(\varphi + 30^\circ)\bigr] = U_l I_l\sin\varphi = \frac{Q}{\sqrt{3}} \implies Q = \sqrt{3}(P_2 - P_1)
    $$

    两式相除即得 $\tan\varphi = \dfrac{Q}{P} = \sqrt{3}\,\dfrac{P_2 - P_1}{P_2 + P_1}$。

*(注：若改用 A/B 线串电流线圈、C 线作电压公共端，则 $P_1 = U_l I_l \cos(\varphi - 30^\circ)$、$P_2 = U_l I_l \cos(\varphi + 30^\circ)$，此时 $Q = \sqrt{3}(P_1 - P_2)$。)*

**两表读数随感性负载阻抗角 $\varphi$ 的变化规律**（正序，A/C 接流、B 共压）：

| 负载阻抗角 $\varphi$ | 功率因数 $\cos\varphi$ | 读数 $P_1$ 与 $P_2$ 关系 | 物理现象 |
| :---: | :---: | :--- | :--- |
| $\varphi = 0^\circ$（纯阻性） | $1$ | $P_1 = P_2 = \dfrac{\sqrt{3}}{2} U_l I_l > 0$ | 两表读数完全相等 |
| $0^\circ < \varphi < 60^\circ$ | $0.5 < \cos\varphi < 1$ | $P_2 > P_1 > 0$ | 两表均正偏，读数不等 |
| $\varphi = 60^\circ$ | $0.5$ | $P_1 = 0,\quad P_2 = P > 0$ | 一表读数为零，总功率等于另一表读数 |
| $60^\circ < \varphi < 90^\circ$ | $0 < \cos\varphi < 0.5$ | $P_1 < 0,\quad P_2 > 0$ | $W_1$ 指针**反偏**，须反接电压（或电流）线圈并记**负值** |
| $\varphi = 90^\circ$（纯感性） | $0$ | $P_1 = -P_2 \ne 0$ | 两表大小相等符号相反，$P = P_1 + P_2 = 0$ |

---

## 典型解题思路与分析步骤

1. **对称三相电路求解（核心高频题型）**：
   - **Step 1 判对称与相序**：确认电源、线阻、负载均三相对称，明确正序或负序，确定参考相量（通常设 $\dot{U}_A = U_p\angle 0^\circ$ 或按题设线电压设基准）；
   - **Step 2 统一化 Y–Y**：$\triangle$ 接电源化为等效 Y 源（$\dot{U}_A = \frac{\dot{U}_{AB}}{\sqrt{3}}\angle -30^\circ$），$\triangle$ 接负载化为等效 Y 负载（$Z_{\mathrm{Y}} = Z_{\triangle}/3$）；
   - **Step 3 画 A 相单相电路**：直接连通 $N$ 与 $N'$，用单相欧姆定律/分压公式算出 $\dot{I}_A$ 和负载端相电压 $\dot{U}_{A'N'}$；
   - **Step 4 还原与补全**：由 $\dot{I}_A, \dot{U}_{A'N'}$ 换算原始 $\triangle$ 接负载相电流、线电压及三相功率，再按 $\mp 120^\circ$ 写出 B、C 两相。
2. **不对称三相电路（含断线/短路故障）**：
   - 有理想中线（$Z_N = 0$）：三相各自独立计算，最后 $\dot{I}_N = \dot{I}_A + \dot{I}_B + \dot{I}_C$；
   - 无中线（三相三线制）或中线断路：先用节点电压法求 $\dot{U}_{N'N}$，再逐相求 $\dot{U}_{A'N'} = \dot{U}_A - \dot{U}_{N'N}$ 与各相电流；若一相开路，置该相导纳 $Y = 0$ 代入 $\dot{U}_{N'N}$ 公式即可。
3. **二瓦计法相关计算**：
   - 先核对是否为三相三线制（若四线制且有中线电流则二瓦计法失效）；
   - 确认相序、电流线圈所在相与电压公共端，直接写出两表各自承受的线电压与线电流夹角（$\varphi \pm 30^\circ$），再联立 $P = P_1 + P_2$ 与 $Q = \pm\sqrt{3}(P_2 - P_1)$ 求功率因数与负载阻抗。

??? example "典型计算例题速览（含线阻 Y–$\triangle$ 电路与二瓦计法）"
    **1. 含输电线阻抗的对称 $\mathrm{Y/\triangle}$ 电路**
    对称三相正序电源线电压 $U_l = 380\mathrm{V}$（$U_p = 220\mathrm{V}$），端线阻抗 $Z_l = (1 + \mathrm{j}2)\,\Omega$，负载为对称 $\triangle$ 接 $Z_{\triangle} = (21 + \mathrm{j}12)\,\Omega$。求线电流 $I_l$、负载端线电压 $U'_l$ 及负载消耗的总有功功率 $P$。

    - **解**：将 $\triangle$ 接负载化为等效 Y 接：$Z_{\mathrm{Y}} = Z_{\triangle}/3 = (7 + \mathrm{j}4)\,\Omega$；
    - 取 A 相单相电路（设 $\dot{U}_A = 220\angle 0^\circ\text{ V}$），单相总阻抗 $Z_{\text{eq}} = Z_l + Z_{\mathrm{Y}} = (8 + \mathrm{j}6)\,\Omega = 10\angle 36.9^\circ\,\Omega$：

    $$
    \dot{I}_A = \frac{220\angle 0^\circ}{10\angle 36.9^\circ} = 22\angle -36.9^\circ\text{ A} \implies I_l = 22\text{ A}
    $$

    - 负载端线电压 $U'_l = \sqrt{3}\,I_l |Z_{\mathrm{Y}}| = \sqrt{3}\times 22\times\sqrt{7^2+4^2} \approx 307.2\text{ V}$；
    - 负载总有功功率 $P = 3 I_l^2 R_{\mathrm{Y}} = 3 \times 22^2 \times 7 = 10.16\text{ kW}$。

    **2. 二瓦计法测对称感性负载参数**
    线电压 $U_l = 380\mathrm{V}$ 的对称正序三相三线制，用二瓦计法（A、C 线串电流线圈，B 线作公共端）测得 $P_1 = 2\text{ kW}, P_2 = 6\text{ kW}$。求 $P, Q, \cos\varphi$ 与线电流 $I_l$。

    - **解**：总有功 $P = P_1 + P_2 = 8\text{ kW}$，总无功 $Q = \sqrt{3}(P_2 - P_1) = 4\sqrt{3} \approx 6.93\text{ kvar}$；
    - 阻抗角 $\tan\varphi = \dfrac{Q}{P} = \dfrac{\sqrt{3}}{2} \implies \varphi \approx 40.9^\circ$，功率因数 $\cos\varphi = \dfrac{2}{\sqrt{7}} \approx 0.756$；
    - 视在功率 $S = \sqrt{P^2 + Q^2} = 4\sqrt{7} \approx 10.58\text{ kVA}$，线电流 $I_l = \dfrac{S}{\sqrt{3}\,U_l} \approx 16.08\text{ A}$。

!!! warning "高频易错点"
    1. **误把 $\varphi$ 当作线电压与线电流的夹角**：功率公式 $P = \sqrt{3} U_l I_l \cos\varphi$ 中的 $\varphi$ 永远是**单相负载的阻抗角**（相电压与相电流之夹角），而不是线电压与线电流的夹角！
    2. **线/相相位差 $\pm 30^\circ$ 记反**：正序时牢记口诀——“**Y 接电压线超相 $30^\circ$，$\triangle$ 接电流线滞相 $30^\circ$**”；若题目改为**负序**，超前与滞后全部颠倒。
    3. **带线阻时错把电源线电压当成负载线电压**：存在输电线阻抗 $Z_l$ 时，必须先化为单相电路扣除线阻压降 $\dot{I}_A Z_l$ 后，才能得到负载端相电压与线电压，切不可直接用电源电压除以负载阻抗。
    4. **二瓦计法中漏掉负号或误用于三相四线制**：当 $\cos\varphi < 0.5$ 时其中一表读数为**负值**，$P = P_1 + P_2$ 为代数和；此外，二瓦计法能测总有功功率**不要求负载对称**，但用 $Q = \sqrt{3}(P_2 - P_1)$ 求无功功率**必须要求电源与负载均对称**。
    5. **无视不对称条件硬套单相法**：只要负载不对称（含某相断线/短路），除非 $\mathrm{Y_0/Y_0}$ 且 $Z_N = 0$，否则 $\dot{U}_{N'N} \ne 0$，绝不能令 $N, N'$ 短接。

---

## 本章核心公式速查

| 知识点 | 核心公式 | 适用条件 / 备注 |
| :--- | :--- | :--- |
| **对称三相电源（正序）** | $\dot{U}_A = U_p\angle 0^\circ,\;\dot{U}_B = U_p\angle -120^\circ,\;\dot{U}_C = U_p\angle 120^\circ$ | $\dot{U}_A + \dot{U}_B + \dot{U}_C = 0$ |
| **Y 接法线/相关系** | $U_l = \sqrt{3}\,U_p,\;\dot{U}_{AB} = \sqrt{3}\,\dot{U}_A\angle +30^\circ,\;\dot{I}_l = \dot{I}_p$ | 对称正序（负序改为 $-30^\circ$） |
| **$\triangle$ 接法线/相关系** | $I_l = \sqrt{3}\,I_p,\;\dot{I}_A = \sqrt{3}\,\dot{I}_{AB}\angle -30^\circ,\;\dot{U}_l = \dot{U}_p$ | 对称正序（负序改为 $+30^\circ$） |
| **对称负载 Y–$\triangle$ 互换** | $Z_{\mathrm{Y}} = \dfrac{1}{3} Z_{\triangle} \iff Z_{\triangle} = 3 Z_{\mathrm{Y}}$ | 同电压下 $I_{l\triangle} = 3 I_{l\mathrm{Y}},\; P_{\triangle} = 3 P_{\mathrm{Y}}$ |
| **中性点位移电压** | $\dot{U}_{N'N} = \dfrac{Y_A\dot{U}_A + Y_B\dot{U}_B + Y_C\dot{U}_C}{Y_A + Y_B + Y_C + Y_N}$ | 不对称 Y 接负载（无中线取 $Y_N = 0$） |
| **对称三相功率** | $P = \sqrt{3}\,U_l I_l\cos\varphi,\; Q = \sqrt{3}\,U_l I_l\sin\varphi,\; S = \sqrt{3}\,U_l I_l$ | $\varphi$ 为每相负载阻抗角；瞬时功率 $p(t) \equiv P$ |
| **二瓦计法（A/C 接流，B 共压）** | $P_1 = U_l I_l\cos(\varphi + 30^\circ),\; P_2 = U_l I_l\cos(\varphi - 30^\circ)$ | 对称正序三相三线制 |
| **二瓦计法求 $P, Q, \tan\varphi$** | $P = P_1 + P_2,\quad Q = \sqrt{3}(P_2 - P_1),\quad \tan\varphi = \sqrt{3}\,\dfrac{P_2 - P_1}{P_2 + P_1}$ | $P = P_1 + P_2$ 对不对称三线制亦成立 |
