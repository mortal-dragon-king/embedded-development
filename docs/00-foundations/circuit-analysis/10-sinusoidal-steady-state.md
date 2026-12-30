# 第 10 章 正弦稳态电路分析

!!! abstract "本章定位与核心脉络"
    本章将第 9 章建立的相量模型全面投入实战，系统解决**单一频率正弦激励下的线性时不变稳态电路**分析与功率计算问题。前半部分以**复阻抗 $Z$ 与复导纳 $Y$**为核心，把直流电路中的串并联、混联、Y-$\Delta$ 变换、节点/网孔法及戴维宁等所有电路定理无缝推广至复数域，并结合**相量图几何法**处理电表有效值类问题；后半部分系统构建交流功率体系（瞬时功率 $p(t)$、有功功率 $P$、无功功率 $Q$、视在功率 $S$ 与复功率 $\tilde{S}$），阐明功率守恒、**并联电容提高功率因数**的工程原理以及**共轭匹配最大功率传输定理**。

---

## 10.1 运用相量法分析正弦稳态电路

对于线性时不变电路，当激励为角频率 $\omega$ 的正弦信号时，电路各处的稳态响应均为同一角频率 $\omega$ 的正弦量，即**线性电路的频率不变性**。

### 10.1.1 复阻抗与复导纳

在关联参考方向下，无源一端口网络的端口电压相量与电流相量满足统一的相量欧姆定律：

$$
\dot{U} = Z\dot{I}, \qquad \dot{I} = Y\dot{U}
$$

- **复阻抗 $Z$（单位：$\Omega$）**：

$$
Z = \frac{\dot{U}}{\dot{I}} = R + \mathrm{j}X = |Z|\angle\varphi_z
$$

  其中实部 $R$ 为等效电阻，虚部 $X$ 为等效电抗，模 $|Z|=\sqrt{R^2+X^2}$，阻抗角 $\varphi_z = \varphi_u - \varphi_i = \arctan\frac{X}{R}$。
- **复导纳 $Y$（单位：$\mathrm{S}$）**：

$$
Y = \frac{\dot{I}}{\dot{U}} = G + \mathrm{j}B = |Y|\angle\varphi_y
$$

  其中实部 $G$ 为等效电导，虚部 $B$ 为等效电纳，模 $|Y|=\sqrt{G^2+B^2}$，导纳角 $\varphi_y = \varphi_i - \varphi_u = -\varphi_z = \arctan\frac{B}{G}$。
- **本质辨析**：计算比值 $\dot{U}/\dot{I}$ 时公共旋转因子 $\mathrm{e}^{\mathrm{j}\omega t}$ 被消去，故 **$Z$ 和 $Y$ 是普通复数（频率 $\omega$ 的函数），而非相量**，书写时字母上方**不加点**。
- **阻抗与导纳的互换关系**（$Y = 1/Z$，切忌误写 $G=1/R$、$B=1/X$）：

$$
Y = \frac{1}{R + \mathrm{j}X} = \frac{R}{R^2+X^2} - \mathrm{j}\frac{X}{R^2+X^2} \;\Longrightarrow\; G = \frac{R}{R^2+X^2},\quad B = -\frac{X}{R^2+X^2}
$$

$$
Z = \frac{1}{G + \mathrm{j}B} = \frac{G}{G^2+B^2} - \mathrm{j}\frac{B}{G^2+B^2} \;\Longrightarrow\; R = \frac{G}{G^2+B^2},\quad X = -\frac{B}{G^2+B^2}
$$

### 10.1.2 $RLC$ 串联与并联电路分析

将 $R$、$L$、$C$ 串联或并联后，可直接对偶对比其相量模型、三角形关系与端口性质：

<figure class="ed-figure" markdown="span">
  ![图 10-1 教材原图：RLC 串联电路相量模型、阻抗/电压三角形与感性/容性相量图](../../assets/circuits/ch10/ct10-01-rlc-series-model-tri.png)
  <figcaption>图 10-1 教材原图：RLC 串联电路时域与相量模型、阻抗/电压三角形及感性/容性相量图（《电路分析》第 2 版）</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 10-2 教材原图：RLC 并联电路相量模型、导纳三角形与电流相量图](../../assets/circuits/ch10/ct10-02-rlc-parallel-model-tri.png)
  <figcaption>图 10-2 教材原图：RLC 并联电路时域与相量模型、导纳三角形及电流相量图（《电路分析》第 2 版）</figcaption>
</figure>

??? note "教材公式推导：$RLC$ 串/并联复阻抗与复导纳及 $Z \leftrightarrow Y$ 互换证明"
    1. **$RLC$ 串联**：设电流相量 $\dot{I}$ 为公共参考相量，由相量 KVL 及元件相量 VCR：

    $$
    \dot{U} = \dot{U}_R + \dot{U}_L + \dot{U}_C = R\dot{I} + \mathrm{j}\omega L\dot{I} + \frac{1}{\mathrm{j}\omega C}\dot{I} = \left[R + \mathrm{j}\!\left(\omega L - \frac{1}{\omega C}\right)\right]\dot{I}
    $$

    记 $X_L = \omega L$、$X_C = \dfrac{1}{\omega C}$、$X = X_L - X_C$，得端口复阻抗：

    $$
    Z = \frac{\dot{U}}{\dot{I}} = R + \mathrm{j}X = \sqrt{R^2 + X^2}\,\angle\arctan\frac{X}{R} = |Z|\angle\varphi_z
    $$

    电压有效值满足 $U = |Z|I = \sqrt{(RI)^2 + (X_L I - X_C I)^2} = \sqrt{U_R^2 + (U_L - U_C)^2}$，即电压三角形与阻抗三角形完全相似。

    2. **$RLC$ 并联**：设端口电压相量 $\dot{U}$ 为公共参考相量，由相量 KCL 及导纳 VCR：

    $$
    \dot{I} = \dot{I}_R + \dot{I}_L + \dot{I}_C = G\dot{U} + \frac{1}{\mathrm{j}\omega L}\dot{U} + \mathrm{j}\omega C\dot{U} = \left[G + \mathrm{j}\!\left(\omega C - \frac{1}{\omega L}\right)\right]\dot{U}
    $$

    记 $B_C = \omega C$、$B_L = \dfrac{1}{\omega L}$、$B = B_C - B_L$，得端口复导纳 $Y = \dfrac{\dot{I}}{\dot{U}} = G + \mathrm{j}B = |Y|\angle\varphi_y$，电流有效值 $I = \sqrt{I_R^2 + (I_C - I_L)^2}$。

    3. **$Z \leftrightarrow Y$ 互换（分母有理化）**：对任意无源一端口 $Z = R + \mathrm{j}X$，分子分母同乘共轭复数 $R - \mathrm{j}X$：

    $$
    Y = \frac{1}{R + \mathrm{j}X} = \frac{R - \mathrm{j}X}{(R + \mathrm{j}X)(R - \mathrm{j}X)} = \frac{R}{R^2 + X^2} + \mathrm{j}\!\left(-\frac{X}{R^2 + X^2}\right) \triangleq G + \mathrm{j}B
    $$

    可见并联等效电导 $G \ne \dfrac{1}{R}$、等效电纳 $B$ 与原电抗 $X$ **符号相反**。

| 对比维度 | $RLC$ 串联电路（以 $\dot{I}$ 为参考） | $RLC$ 并联电路（以 $\dot{U}$ 为参考） |
| :--- | :--- | :--- |
| **相量方程** | $\dot{U} = \dot{U}_R + \dot{U}_L + \dot{U}_C = \left[R + \mathrm{j}\!\left(\omega L - \frac{1}{\omega C}\right)\right]\dot{I}$ | $\dot{I} = \dot{I}_R + \dot{I}_L + \dot{I}_C = \left[G + \mathrm{j}\!\left(\omega C - \frac{1}{\omega L}\right)\right]\dot{U}$ |
| **复阻抗 / 复导纳** | $Z = R + \mathrm{j}(X_L - X_C) = R + \mathrm{j}X = \lvert Z\rvert\angle\varphi_z$ | $Y = G + \mathrm{j}(B_C - B_L) = G + \mathrm{j}B = \lvert Y\rvert\angle\varphi_y$ |
| **模与相角** | $\lvert Z\rvert=\sqrt{R^2+X^2},\; \varphi_z = \arctan\dfrac{X_L-X_C}{R}$ | $\lvert Y\rvert=\sqrt{G^2+B^2},\; \varphi_y = \arctan\dfrac{B_C-B_L}{G}$ |
| **相似直角三角形** | **阻抗三角形** $(R, X, \lvert Z\rvert)$ $\sim$ **电压三角形** $(U_R, \lvert U_L-U_C\rvert, U)$ | **导纳三角形** $(G, B, \lvert Y\rvert)$ $\sim$ **电流三角形** $(I_R, \lvert I_C-I_L\rvert, I)$ |
| **有效值关系** | $U = \sqrt{U_R^2 + (U_L - U_C)^2}$ | $I = \sqrt{I_R^2 + (I_C - I_L)^2}$ |
| **呈感性条件** | $X_L > X_C \;(X>0,\; \varphi_z>0)$，$\dot{U}$ 超前 $\dot{I}$ | $B_L > B_C \;(B<0,\; \varphi_y<0)$，$\dot{I}$ 滞后 $\dot{U}$ |
| **呈容性条件** | $X_L < X_C \;(X<0,\; \varphi_z<0)$，$\dot{U}$ 滞后 $\dot{I}$ | $B_C > B_L \;(B>0,\; \varphi_y>0)$，$\dot{I}$ 超前 $\dot{U}$ |
| **谐振（纯阻性）** | $X_L = X_C \;(X=0,\; \varphi_z=0)$，$Z=R$，**串联谐振** | $B_C = B_L \;(B=0,\; \varphi_y=0)$，$Y=G$，**并联谐振** |

### 10.1.3 复阻抗与复导纳的串联、并联、混联与交流电桥

1. **串联与分压**：$n$ 个复阻抗串联时 $Z = \sum_{k=1}^n Z_k$；两阻抗串联分压：

$$
\dot{U}_1 = \frac{Z_1}{Z_1 + Z_2}\dot{U}, \qquad \dot{U}_2 = \frac{Z_2}{Z_1 + Z_2}\dot{U}
$$

2. **并联与分流**：$n$ 个复导纳并联时 $Y = \sum_{k=1}^n Y_k$；两阻抗并联分流：

$$
\dot{I}_1 = \frac{Z_2}{Z_1 + Z_2}\dot{I} = \frac{Y_1}{Y_1 + Y_2}\dot{I}, \qquad \dot{I}_2 = \frac{Z_1}{Z_1 + Z_2}\dot{I} = \frac{Y_2}{Y_1 + Y_2}\dot{I}
$$

3. **混联与 Y-$\Delta$ 等效变换**：直流电阻的混联化简及星-三角变换公式只需将电阻 $R$ 替换为复阻抗 $Z$ 即可直接沿用（如双 T 选频网络化简）。
4. **交流电桥平衡条件**：四臂复阻抗 $Z_1, Z_2, Z_3, Z_4$ 组成的桥式电路中，桥支路两端等电位（平衡）的条件为：

$$
Z_1 Z_4 = Z_2 Z_3 \;\Longleftrightarrow\;
\begin{cases}
|Z_1||Z_4| = |Z_2||Z_3| \\
\varphi_1 + \varphi_4 = \varphi_2 + \varphi_3 \pmod{2\pi}
\end{cases}
$$

> 注：平衡条件要求**模的乘积相等**且**阻抗角之和相等**；若两串联桥臂恰好满足 $Z_1+Z_2=0$（如 $Z_1=\mathrm{j}\,\Omega, Z_2=-\mathrm{j}\,\Omega, Z_3=-\mathrm{j}\,\Omega, Z_4=\mathrm{j}\,\Omega$），虽形式上 $Z_1 Z_4 = Z_2 Z_3 = -1$，但出现分母为零的谐振奇异态，电桥并不平衡，须通过 Y-$\Delta$ 变换求等效阻抗。

### 10.1.4 正弦稳态电路的一般相量分析法

直流电路的三大分析体系均可无缝移植至相量域（将 $R\to Z$、$G\to Y$、$u\to\dot{U}$、$i\to\dot{I}$）：

- **等效变换法**：阻抗串并联、Y-$\Delta$ 变换、含源支路戴维宁/诺顿互换、对称电路化简。
- **方程分析法**：支路法、网孔/回路电流法、节点电压法（自导纳与互导纳均为复导纳）。
- **网络定理法**：叠加定理、替代定理、戴维宁定理（$\dot{U}_{\mathrm{oc}}, Z_{\mathrm{eq}}$）、诺顿定理（$\dot{I}_{\mathrm{sc}}, Y_{\mathrm{eq}}$）、特勒根定理、互易定理。

**相量法的适用范围与限制**：
1. 仅适用于**正弦稳态**分析，不适用于换路后的暂态（过渡）过程。
2. 仅适用于**单一确定频率**的正弦激励；若存在多个不同频率激励，须按**叠加定理**对每个频率分别建立对应相量模型求解，再还原为**时域瞬时值叠加**。
3. 仅适用于**线性时不变（LTI）电路**，不能直接用于非正弦周期信号或非线性电路。

---

## 10.2 正弦稳态电路的功率

设无源一端口网络（关联参考方向）的端口电压和电流为 $u(t)=\sqrt{2}U\cos(\omega t+\varphi_u)$、$i(t)=\sqrt{2}I\cos(\omega t+\varphi_i)$，功率因数角（等于端口等效阻抗角）为 $\varphi = \varphi_u - \varphi_i$。

### 10.2.1 瞬时功率

<figure class="ed-figure" markdown="span">
  ![图 10-3 教材原图：无源一端口电路、瞬时功率波形与功率三角形](../../assets/circuits/ch10/ct10-03-inst-power-triangle.png)
  <figcaption>图 10-3 教材原图：无源一端口电路、瞬时功率波形及功率三角形（《电路分析》第 2 版）</figcaption>
</figure>

$$
p(t) = u(t)i(t) = 2UI\cos(\omega t+\varphi_u)\cos(\omega t+\varphi_i) = UI\cos(\varphi_u-\varphi_i) + UI\cos(2\omega t+\varphi_u+\varphi_i)
$$

若取 $\varphi_i = 0$（则 $\varphi_u = \varphi$），利用三角恒等式可分解为**有功脉动分量**与**无功往返分量**：

$$
p(t) = UI\cos\varphi\,(1 + \cos 2\omega t) - UI\sin\varphi\,\sin 2\omega t = P(1 + \cos 2\omega t) - Q\sin 2\omega t
$$

??? note "教材公式推导：瞬时功率分解、有功功率积分与复功率守恒证明"
    1. **瞬时功率的积化和差与分量分解**：令 $u(t)=\sqrt{2}U\cos(\omega t+\varphi_u)$、$i(t)=\sqrt{2}I\cos(\omega t+\varphi_i)$，由 $2\cos\alpha\cos\beta = \cos(\alpha-\beta)+\cos(\alpha+\beta)$：

    $$
    p(t) = u(t)i(t) = 2UI\cos(\omega t+\varphi_u)\cos(\omega t+\varphi_i) = UI\cos(\varphi_u-\varphi_i) + UI\cos(2\omega t + \varphi_u + \varphi_i)
    $$

    取计时起点使 $\varphi_i = 0$，则 $\varphi_u = \varphi$，对第二项展开 $\cos(2\omega t+\varphi) = \cos 2\omega t\cos\varphi - \sin 2\omega t\sin\varphi$：

    $$
    p(t) = UI\cos\varphi + UI\cos\varphi\cos 2\omega t - UI\sin\varphi\sin 2\omega t = \underbrace{UI\cos\varphi(1+\cos 2\omega t)}_{\ge 0\text{，单向消耗}} \underbrace{- UI\sin\varphi\sin 2\omega t}_{\text{正负对称，周期均值}=0}
    $$

    2. **有功功率的周期积分**：在一个周期 $T = 2\pi/\omega$ 内，二倍频余弦项积分恒为零：

    $$
    P = \frac{1}{T}\int_0^T p(t)\,\mathrm{d}t = \frac{1}{T}\int_0^T UI\cos\varphi\,\mathrm{d}t + \frac{UI}{T}\underbrace{\int_0^T \cos(2\omega t+\varphi_u+\varphi_i)\,\mathrm{d}t}_{=0} = UI\cos\varphi
    $$

    3. **复功率与全电路守恒性**：由相量形式特勒根定理（相量电压 $\dot{U}_k$ 满足 KVL，而共轭电流相量 $\dot{I}_k^*$ 仍满足 KCL $\sum \dot{I}_k^* = (\sum \dot{I}_k)^* = 0$），立刻得：

    $$
    \sum_{k=1}^{b} \tilde{S}_k = \sum_{k=1}^{b} \dot{U}_k \dot{I}_k^* = 0 \implies \sum_{k=1}^{b} P_k + \mathrm{j}\sum_{k=1}^{b} Q_k = 0 \implies \sum_{k=1}^{b} P_k = 0,\quad \sum_{k=1}^{b} Q_k = 0
    $$

    即全电路中各元件（含电源）的有功功率与无功功率分别严格守恒。

- 瞬时功率由**恒定分量** $UI\cos\varphi$ 和**二倍频（$2\omega$）交变分量**组成。
- 只要 $\varphi \ne 0$，在一个周期内会出现两次 $p(t)<0$ 的区间，表明电路中的储能元件（$L$ 或 $C$）将吸收的能量送回电源。

### 10.2.2 有功功率、无功功率、视在功率与复功率

为了用相量直接刻画正弦稳态功率，定义电压相量 $\dot{U}$ 与**电流共轭相量 $\dot{I}^*$** 的乘积为**复功率 $\tilde{S}$**：

$$
\tilde{S} = \dot{U}\dot{I}^* = (U\mathrm{e}^{\mathrm{j}\varphi_u})(I\mathrm{e}^{-\mathrm{j}\varphi_i}) = UI\mathrm{e}^{\mathrm{j}(\varphi_u-\varphi_i)} = UI\cos\varphi + \mathrm{j}\,UI\sin\varphi = P + \mathrm{j}Q
$$

> **核心结论**：$\dot{U}\dot{I}$ 的相角为 $\varphi_u+\varphi_i$，无物理意义；唯有 $\tilde{S} = \dot{U}\dot{I}^*$ 才能将 $P$、$Q$、$S$ 与 $\varphi$ 统一编码为一个复数。复功率不是相量，不对应任何正弦量。

五类功率的系统对比如下：

| 功率名称 | 符号 | 定义 / 计算式 | 单位 | 物理意义与性质 | 可叠加性与守恒性 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **瞬时功率** | $p(t)$ | $u(t)i(t)$ | $\mathrm{W}$ | 任一时刻端口吸收功率；含 $2\omega$ 分量 | 瞬时满足守恒 $\sum p_k(t)=0$ |
| **有功（平均）功率** | $P$ | $\frac{1}{T}\!\int_0^T p(t)\mathrm{d}t = UI\cos\varphi = \mathrm{Re}[\tilde{S}] = I^2 R = U^2 G$ | $\mathrm{W}$ | 一周期平均消耗功率，全部由电阻消耗；无源网络 $P\ge 0$ | **可叠加、守恒**（$P=\sum P_k$） |
| **无功功率** | $Q$ | $UI\sin\varphi = \mathrm{Im}[\tilde{S}] = I^2 X = -U^2 B$ | $\mathrm{Var}$ | 衡量电源与储能元件间能量往返交换的最大速率；感性 $Q>0$（吸无功），容性 $Q<0$（发无功），阻性 $Q=0$ | **可叠加、守恒**（$Q=\sum Q_k$） |
| **视在功率** | $S$ | $UI = \lvert\tilde{S}\rvert = \sqrt{P^2+Q^2} = I^2\lvert Z\rvert = U^2\lvert Y\rvert$ | $\mathrm{VA}$ | 电气设备（变压器、电机）的额定“容量” | **一般不可叠加、不守恒**（$S \ne \sum S_k$） |
| **复功率** | $\tilde{S}$ | $\dot{U}\dot{I}^* = P + \mathrm{j}Q = S\angle\varphi = I^2 Z = \dfrac{U^2}{Z^*}$ | $\mathrm{VA}$ | 统一表征 $P, Q, S, \varphi$ 的复数工具 | **可叠加、守恒**（$\tilde{S}=\sum\tilde{S}_k$） |

**功率三角形**（与阻抗三角形相似）：以 $P$ 为邻边、$Q$ 为对边、$S$ 为斜边构成直角三角形，满足：

$$
S = \sqrt{P^2 + Q^2}, \qquad \cos\varphi = \frac{P}{S}, \qquad \tan\varphi = \frac{Q}{P}
$$

**相量的有功/无功分量分解**：以 $\dot{U}$ 为基准，可将电流相量分解为与 $\dot{U}$ 同相的**有功分量** $\dot{I}_P$（$I_P = I\cos\varphi$）和与 $\dot{U}$ 正交的**无功分量** $\dot{I}_Q$（$I_Q = I\sin\varphi$），且 $\dot{I} = \dot{I}_P + \dot{I}_Q$。

### 10.2.3 功率的可叠加性与守恒性

对于含 $b$ 条支路的完整电路（各支路取关联参考方向），由相量 KCL、KVL（等价于特勒根定理）可得：

$$
\sum_{k=1}^{b} \tilde{S}_k = 0 \;\Longrightarrow\; \sum_{k=1}^{b} P_k = 0, \qquad \sum_{k=1}^{b} Q_k = 0
$$

而视在功率是复功率的模，由三角不等式 $|\sum \tilde{S}_k| \le \sum |\tilde{S}_k|$ 可知，**总视在功率一般不等于各支路视在功率的代数和**（仅当各支路阻抗角完全相同时才取等号），计算总视在功率必须先分别累加 $P=\sum P_k$ 和 $Q=\sum Q_k$，再求 $S=\sqrt{P^2+Q^2}$。

### 10.2.4 功率因数及其提高

<figure class="ed-figure" markdown="span">
  ![图 10-4 教材原图：并联电容提高功率因数电路与相量图及最大功率传输戴维宁模型](../../assets/circuits/ch10/ct10-04-pf-comp-match.png)
  <figcaption>图 10-4 教材原图：感性负载并联电容补偿电路（左）、补偿相量图（中）及正弦稳态最大功率传输戴维宁模型（右）（《电路分析》第 2 版）</figcaption>
</figure>

**功率因数**定义为 $\lambda = \cos\varphi = P/S$，决定负载从电源容量 $S$ 中有效利用有功功率的比例。

- **提高功率因数的两大经济意义**：
  1. **充分利用电源设备容量**：变压器容量 $S$ 一定时，$\cos\varphi$ 越高，可输出的有功功率 $P=S\cos\varphi$ 越大。
  2. **降低输电线路损耗、提高传输效率**：在负载有功功率 $P_2$ 和端电压 $U_2$ 恒定时，线路电流 $I = \dfrac{P_2}{U_2\cos\varphi}$；提高 $\cos\varphi$ 可减小电流 $I$，从而大幅降低线路损耗 $R_l I^2$，提高传输效率 $\eta = \dfrac{P_2}{P_2 + R_l I^2}\times 100\%$。
- **并联电容静态补偿原理**：工业负载绝大多数为感性（$Q_L>0$，$\dot{I}_1$ 滞后 $\dot{U}$ 角度 $\varphi$）。在感性负载两端**并联补偿电容 $C$** 后：
  - 负载端电压 $U$、负载自身电流 $\dot{I}_1$ 和有功功率 $P$ **保持不变**；
  - 电容电流 $\dot{I}_C$ 超前 $\dot{U}$ $90^\circ$（发出容性无功 $Q_C = -\omega C U^2$），抵消部分感性无功电流，使总电流有效值 $I$ 减小、功率因数角由 $\varphi$ 减小至 $\varphi'$（$\cos\varphi' > \cos\varphi$）。
- **所需并联电容量公式**：由补偿前后无功电流差 $I_C = I_Q - I_Q' = \frac{P}{U}(\tan\varphi - \tan\varphi') = \omega C U$，得：

$$
C = \frac{P(\tan\varphi - \tan\varphi')}{\omega U^2}
$$

??? note "教材公式推导：并联电容补偿公式的相量与无功平衡双重推导"
    设感性负载 $RL$ 两端电压 $\dot{U} = U\angle 0^\circ$ 恒定，补偿前负载电流为 $\dot{I}_1$（滞后 $\dot{U}$ 角度 $\varphi$），有功功率 $P = UI_1\cos\varphi$、感性无功功率 $Q_1 = UI_1\sin\varphi = P\tan\varphi$。

    并联电容 $C$ 后，电容支路吸收（实际为发出）的无功功率为 $Q_C = -\omega C U^2$，且不消耗有功功率（$P_C = 0$）。由有功、无功可叠加性：

    $$
    P' = P + P_C = P, \qquad Q' = Q_1 + Q_C = P\tan\varphi - \omega C U^2
    $$

    另一方面，补偿后总功率因数角变为 $\varphi'$，须满足 $Q' = P'\tan\varphi' = P\tan\varphi'$。联立消去 $Q'$：

    $$
    P\tan\varphi - \omega C U^2 = P\tan\varphi' \implies \omega C U^2 = P(\tan\varphi - \tan\varphi') \implies C = \frac{P(\tan\varphi - \tan\varphi')}{\omega U^2}
    $$

    用相量图几何亦同：有功电流分量 $I_P = I_1\cos\varphi = I\cos\varphi' = \dfrac{P}{U}$ 保持不变，补偿电容电流 $I_2 = \omega C U$ 恰好等于无功电流的减小量 $I_Q - I_Q' = I_P(\tan\varphi - \tan\varphi')$，立得同一公式。

> 注：实际工程中通常将感性负载的功率因数补偿至接近 $1$（如 $0.9\sim 0.98$）的**欠补偿**状态，一般不采用过补偿（避免电路转为容性增大电流或引发谐振与电压升高）。

### 10.2.5 正弦稳态电路中的最大功率传输

任意线性含源一端口网络经戴维宁等效后，可表示为电压源 $\dot{U}_{\mathrm{oc}}$ 与等效内阻 $Z_{\mathrm{eq}} = R_{\mathrm{eq}} + \mathrm{j}X_{\mathrm{eq}}$（设 $R_{\mathrm{eq}} > 0$）串联，外接负载 $Z_{\mathrm{L}} = R_{\mathrm{L}} + \mathrm{j}X_{\mathrm{L}}$。负载吸收的有功功率为：

$$
P_{\mathrm{L}} = R_{\mathrm{L}} I^2 = \frac{R_{\mathrm{L}} U_{\mathrm{oc}}^2}{(R_{\mathrm{eq}} + R_{\mathrm{L}})^2 + (X_{\mathrm{eq}} + X_{\mathrm{L}})^2}
$$

根据负载参数的调节约束，分为以下典型情形：

| 负载可调约束 | 最大功率传输条件 | 最大负载功率 $P_{\mathrm{Lmax}}$ | 说明 |
| :--- | :--- | :--- | :--- |
| **仅 $X_{\mathrm{L}}$ 可调**（$R_{\mathrm{L}}$ 固定） | $X_{\mathrm{L}} = -X_{\mathrm{eq}}$ | $\dfrac{R_{\mathrm{L}} U_{\mathrm{oc}}^2}{(R_{\mathrm{eq}} + R_{\mathrm{L}})^2}$ | 回路总电抗为零，发生**串联谐振** |
| **$R_{\mathrm{L}}$ 与 $X_{\mathrm{L}}$ 均可调（共轭匹配）** | $R_{\mathrm{L}} = R_{\mathrm{eq}},\; X_{\mathrm{L}} = -X_{\mathrm{eq}}$ 即 **$Z_{\mathrm{L}} = Z_{\mathrm{eq}}^*$** | $\dfrac{U_{\mathrm{oc}}^2}{4 R_{\mathrm{eq}}}$ | 称为**最佳匹配 / 共轭匹配**，传输效率 $\eta = 50\%$ |
| **仅纯电阻负载 $R_{\mathrm{L}}$ 可调**（$X_{\mathrm{L}}=0$） | $R_{\mathrm{L}} = \lvert Z_{\mathrm{eq}}\rvert = \sqrt{R_{\mathrm{eq}}^2 + X_{\mathrm{eq}}^2}$ | $\dfrac{U_{\mathrm{oc}}^2}{2(R_{\mathrm{eq}} + \lvert Z_{\mathrm{eq}}\rvert)}$ | 称为**模匹配**（$P_{\mathrm{Lmax}}$ 小于共轭匹配值） |

??? note "教材公式推导：共轭匹配（$Z_{\mathrm{L}}=Z_{\mathrm{eq}}^*$）与模匹配（$R_{\mathrm{L}}=|Z_{\mathrm{eq}}|$）的微积分严格证明"
    如图 10-4（右）所示，回路电流有效值 $I = \dfrac{U_{\mathrm{oc}}}{\sqrt{(R_{\mathrm{eq}} + R_{\mathrm{L}})^2 + (X_{\mathrm{eq}} + X_{\mathrm{L}})^2}}$，负载有功功率为：

    $$
    P_{\mathrm{L}}(R_{\mathrm{L}}, X_{\mathrm{L}}) = R_{\mathrm{L}} I^2 = \frac{R_{\mathrm{L}} U_{\mathrm{oc}}^2}{(R_{\mathrm{eq}} + R_{\mathrm{L}})^2 + (X_{\mathrm{eq}} + X_{\mathrm{L}})^2}
    $$

    1. **$R_{\mathrm{L}}, X_{\mathrm{L}}$ 均独立可调（共轭匹配）**：
       首先固定 $R_{\mathrm{L}}$，分母中 $(X_{\mathrm{eq}} + X_{\mathrm{L}})^2 \ge 0$，显然当且仅当 **$X_{\mathrm{L}} = -X_{\mathrm{eq}}$** 时分母最小、$P_{\mathrm{L}}$ 极大（等价于 $\dfrac{\partial P_{\mathrm{L}}}{\partial X_{\mathrm{L}}} = 0$），此时退化为单变量函数：

    $$
    P_{\mathrm{L}}(R_{\mathrm{L}}, -X_{\mathrm{eq}}) = \frac{R_{\mathrm{L}} U_{\mathrm{oc}}^2}{(R_{\mathrm{eq}} + R_{\mathrm{L}})^2}
    $$

    再对 $R_{\mathrm{L}}$ 求导并令导数为零：

    $$
    \frac{\mathrm{d}P_{\mathrm{L}}}{\mathrm{d}R_{\mathrm{L}}} = U_{\mathrm{oc}}^2 \cdot \frac{(R_{\mathrm{eq}} + R_{\mathrm{L}})^2 - 2R_{\mathrm{L}}(R_{\mathrm{eq}} + R_{\mathrm{L}})}{(R_{\mathrm{eq}} + R_{\mathrm{L}})^4} = U_{\mathrm{oc}}^2 \cdot \frac{R_{\mathrm{eq}} - R_{\mathrm{L}}}{(R_{\mathrm{eq}} + R_{\mathrm{L}})^3} = 0 \implies R_{\mathrm{L}} = R_{\mathrm{eq}}
    $$

    综上得共轭匹配条件 $Z_{\mathrm{L}} = R_{\mathrm{eq}} - \mathrm{j}X_{\mathrm{eq}} = Z_{\mathrm{eq}}^*$，代回得 $P_{\mathrm{Lmax}} = \dfrac{U_{\mathrm{oc}}^2}{4R_{\mathrm{eq}}}$；此时电源内阻耗散功率 $P_{\mathrm{eq}} = R_{\mathrm{eq}} I^2 = P_{\mathrm{Lmax}}$，传输效率 $\eta = \dfrac{P_{\mathrm{Lmax}}}{P_{\mathrm{Lmax}} + P_{\mathrm{eq}}} = 50\%$。

    2. **仅纯电阻 $R_{\mathrm{L}}$ 可调（$X_{\mathrm{L}} = 0$，模匹配）**：

    $$
    P_{\mathrm{L}}(R_{\mathrm{L}}) = \frac{R_{\mathrm{L}} U_{\mathrm{oc}}^2}{(R_{\mathrm{eq}} + R_{\mathrm{L}})^2 + X_{\mathrm{eq}}^2} = \frac{U_{\mathrm{oc}}^2}{R_{\mathrm{L}} + 2R_{\mathrm{eq}} + \dfrac{R_{\mathrm{eq}}^2 + X_{\mathrm{eq}}^2}{R_{\mathrm{L}}}}
    $$

    对分母应用均值不等式 $R_{\mathrm{L}} + \dfrac{|Z_{\mathrm{eq}}|^2}{R_{\mathrm{L}}} \ge 2|Z_{\mathrm{eq}}|$，当且仅当 **$R_{\mathrm{L}} = |Z_{\mathrm{eq}}| = \sqrt{R_{\mathrm{eq}}^2 + X_{\mathrm{eq}}^2}$** 时取等号，最大功率为 $P_{\mathrm{Lmax}} = \dfrac{U_{\mathrm{oc}}^2}{2(R_{\mathrm{eq}} + |Z_{\mathrm{eq}}|)}$。

**工程应用边界**：共轭匹配时效率仅为 $50\%$ 且电流极大，**电力系统严禁工作在共轭匹配状态**（追求高效率）；而**通信工程与射频/小信号电子电路**中信号微弱，常采用共轭匹配以获取最大信号功率。

---

## 典型解题思路与分析步骤

### 1. 一般正弦稳态电路的相量法求解

1. **构建相量模型**：将独立源化为有效值相量，电阻记为 $R$、电感记为 $\mathrm{j}\omega L$、电容记为 $\frac{1}{\mathrm{j}\omega C}$，保留受控源控制系数。
2. **选定参考相量**：若题目未指定初相角，串联电路优先取公共电流 $\dot{I}=I\angle 0^\circ$，并联电路优先取公共电压 $\dot{U}=U\angle 0^\circ$。
3. **选用最简电路方法求解**：简单网络用阻抗串并联与分压/分流；多节点选节点电压法；求单一支路或最大功率优先用戴维宁等效。
4. **还原结果**：按题目要求输出有效值（取模）或时域瞬时表达式（乘 $\sqrt{2}$ 并还原 $\cos(\omega t+\varphi)$）。

### 2. 相量图几何法求解元件参数（电表读数题型）

当题目仅给出若干电压表/电流表有效值读数（无相位信息）时，直接列复数方程往往十分繁琐，应优先使用**相量图法**：
1. 找一条已知元件性质（如纯电阻）的支路，取其电压或电流为 $0^\circ$ 参考相量。
2. 依据各元件的相位约束（电阻同相、电感电压超前 $90^\circ$、电容电流超前 $90^\circ$）与 KCL/KVL 闭合关系定性画出相量三角形。
3. 利用**勾股定理、等腰三角形性质或余弦定理**直接解出各相角与分量有效值，进而反推 $R, L, C$。

### 3. 功率计算与并联电容补偿

1. 多支路并联/混联求总功率：优先用复功率 $\tilde{S}_k = \dot{U}_k\dot{I}_k^* = I_k^2 Z_k$，分别累加 $P=\sum P_k$、$Q=\sum Q_k$，再算 $S=\sqrt{P^2+Q^2}$ 与 $\cos\varphi = P/S$。
2. 功率因数补偿：先求原负载有功功率 $P$ 与原功率因数角 $\varphi = \arccos(\cos\varphi)$，再代入 $C = \dfrac{P(\tan\varphi - \tan\varphi')}{\omega U^2}$；注意补偿后负载支路电流不变，总电流变为 $I' = \dfrac{P}{U\cos\varphi'}$。

### 4. 最大功率传输（含受控源电路）

1. 断开待求负载 $Z_{\mathrm{L}}$，在端口处求开路电压相量 $\dot{U}_{\mathrm{oc}}$。
2. 将所有**独立源置零**（电压源短路、电流源开路），**保留受控源**，采用**外加测试电源法**（加 $\dot{U}_x$ 求 $\dot{I}_x$）求戴维宁等效阻抗 $Z_{\mathrm{eq}} = \dot{U}_x/\dot{I}_x$。
3. 按约束写出匹配条件（共轭匹配 $Z_{\mathrm{L}} = Z_{\mathrm{eq}}^*$）并代入 $P_{\mathrm{Lmax}} = \dfrac{U_{\mathrm{oc}}^2}{4R_{\mathrm{eq}}}$（注意分子用有效值平方 $U_{\mathrm{oc}}^2$，若为幅值 $U_{\mathrm{ocm}}$ 则分母为 $8R_{\mathrm{eq}}$）。

---

!!! warning "高频易错点"
    1. **阻抗与导纳倒数误算**：若 $Z = R + \mathrm{j}X$，其等效导纳的实部 $G \ne \frac{1}{R}$、虚部 $B \ne \frac{1}{X}$；正确转换必须有理化：$G = \frac{R}{R^2+X^2},\; B = -\frac{X}{R^2+X^2}$，尤其注意感性阻抗（$X>0$）对应的电纳为**负值**（$B<0$）。
    2. **复功率公式漏写共轭号**：误算 $\dot{U}\dot{I}$ 而非 $\dot{U}\dot{I}^*$，会导致有功功率和无功功率的相角变为 $\varphi_u+\varphi_i$ 而全盘皆错；同样注意 $\tilde{S} = \frac{U^2}{Z^*}$（分母为 $Z$ 的共轭，而非 $Z$）。
    3. **将视在功率直接相加**：总视在功率 $S \ne S_1 + S_2$；唯有复功率、有功功率和无功功率满足可叠加性，总视在功率须由 $S=\sqrt{(\sum P_k)^2+(\sum Q_k)^2}$ 算出。
    4. **并联电容补偿后误以为负载电流或有功功率改变**：只要电网端口电压 $U$ 恒定，并联电容只改变干路总电流与总功率因数，**感性负载本身的电流 $\dot{I}_1$、有功功率 $P$ 及自身功率因数均不变**。
    5. **共轭匹配公式中有效值与幅值混淆**：$P_{\mathrm{Lmax}} = \dfrac{U_{\mathrm{oc}}^2}{4R_{\mathrm{eq}}}$ 中 $U_{\mathrm{oc}}$ 必须为**有效值**；若题干直接给出余弦幅值 $U_{\mathrm{m}}$，须先除以 $\sqrt{2}$ 或改用 $\dfrac{U_{\mathrm{ocm}}^2}{8R_{\mathrm{eq}}}$。
    6. **无源网络符号约定错误**：仅在**关联参考方向**下，电阻消耗 $P=I^2R>0$、电感吸收感性无功 $Q_L = I^2 X_L > 0$、电容吸收容性无功 $Q_C = -I^2 X_C < 0$（即发出无功）；计算电源发出的复功率时采用非关联方向 $\tilde{S}_{\text{发}} = \dot{U}\dot{I}^*$。

---

## 本章核心公式速查

| 类别 | 核心公式 | 备注 |
| :--- | :--- | :--- |
| **复阻抗与复导纳** | $Z = \dfrac{\dot{U}}{\dot{I}} = R + \mathrm{j}X = \lvert Z\rvert\angle\varphi_z,\quad Y = \dfrac{1}{Z} = G + \mathrm{j}B = \lvert Y\rvert\angle\varphi_y$ | $\varphi_z = \varphi_u - \varphi_i = -\varphi_y$ |
| **$Z \leftrightarrow Y$ 互换** | $G = \dfrac{R}{R^2+X^2},\; B = -\dfrac{X}{R^2+X^2};\quad R = \dfrac{G}{G^2+B^2},\; X = -\dfrac{B}{G^2+B^2}$ | 感性 $X>0 \Leftrightarrow B<0$ |
| **$RLC$ 串/并联** | 串联：$Z = R + \mathrm{j}\!\left(\omega L - \dfrac{1}{\omega C}\right)$；并联：$Y = G + \mathrm{j}\!\left(\omega C - \dfrac{1}{\omega L}\right)$ | 谐振条件：$X_L=X_C$ 或 $B_C=B_L$ |
| **分压 / 分流与电桥** | $\dot{U}_1=\dfrac{Z_1}{Z_1+Z_2}\dot{U},\quad \dot{I}_1=\dfrac{Z_2}{Z_1+Z_2}\dot{I},\quad Z_1 Z_4 = Z_2 Z_3$ | 交流电桥须模积与角和双平衡 |
| **瞬时功率** | $p(t) = UI\cos\varphi + UI\cos(2\omega t+\varphi_u+\varphi_i) = P(1+\cos 2\omega t) - Q\sin 2\omega t$ | 后式取 $\varphi_i=0$；频率为 $2\omega$ |
| **复功率与功率三角形** | $\tilde{S} = \dot{U}\dot{I}^* = P + \mathrm{j}Q = S\angle\varphi = I^2 Z = \dfrac{U^2}{Z^*}$ | $P=UI\cos\varphi,\; Q=UI\sin\varphi,\; S=\sqrt{P^2+Q^2}$ |
| **功率守恒与叠加** | $\tilde{S}=\sum\tilde{S}_k,\quad P=\sum P_k,\quad Q=\sum Q_k,\quad S\ne\sum S_k$ | 完整电路代数和为零 |
| **并联电容补偿** | $C = \dfrac{P(\tan\varphi - \tan\varphi')}{\omega U^2},\quad I = \dfrac{P}{U\cos\varphi}$ | 仅改变干路电流，不改负载状态 |
| **最大功率传输** | 共轭匹配：$Z_{\mathrm{L}} = Z_{\mathrm{eq}}^* \;\Rightarrow\; P_{\mathrm{Lmax}} = \dfrac{U_{\mathrm{oc}}^2}{4 R_{\mathrm{eq}}}$（$\eta=50\%$） | 纯电阻负载：$R_{\mathrm{L}}=\lvert Z_{\mathrm{eq}}\rvert$ |
