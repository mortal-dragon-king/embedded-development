# 第 11 章 含有磁耦合元件的正弦稳态电路分析

!!! abstract "本章定位与核心脉络"
    本章将第 9–10 章的相量法推广至含有**磁耦合元件**（耦合电感、空心变压器、理想变压器）的正弦稳态电路。与普通电阻/电感不同，磁耦合元件的端口电压不仅取决于自身电流，还受另一线圈电流通过磁场产生的互感电动势影响。

    **知识演进主线**：磁耦合与同名端（建立元件伏安关系）$\rightarrow$ 耦合电感串并联与等效去耦（化有互感为无互感）$\rightarrow$ 空心变压器（引入/反射阻抗与单侧等效）$\rightarrow$ 理想变压器（全耦合无损耗极限下的变压、变流与阻抗变换）。

---

## 11.1 磁耦合

### 11.1.1 磁耦合线圈

两个彼此靠近的线性时不变密绕线圈（匝数 $N_1, N_2$）通以时变电流 $i_1(t), i_2(t)$ 时，各自产生的磁通不仅与本线圈交链（自感磁通 $\Phi_{11}, \Phi_{22}$），还与另一线圈交链（互感磁通 $\Phi_{21}, \Phi_{12}$）。

- **自感与互感磁通链**：
  $\Psi_{11} = N_1\Phi_{11} = L_1 i_1$，$\Psi_{21} = N_2\Phi_{21} = M_{21} i_1$；同理 $\Psi_{22} = L_2 i_2$，$\Psi_{12} = M_{12} i_2$。对于线性互易介质，互感系数相等：$M_{12} = M_{21} \triangleq M$（单位：$\mathrm{H}$）。
- **时域与相量伏安关系**（两线圈均取电压、电流关联参考方向）：

$$
\begin{cases}
u_1(t) = L_1 \dfrac{\mathrm{d}i_1}{\mathrm{d}t} \pm M \dfrac{\mathrm{d}i_2}{\mathrm{d}t} \\[8pt]
u_2(t) = L_2 \dfrac{\mathrm{d}i_2}{\mathrm{d}t} \pm M \dfrac{\mathrm{d}i_1}{\mathrm{d}t}
\end{cases}
\qquad \Longleftrightarrow \qquad
\begin{cases}
\dot{U}_1 = \mathrm{j}\omega L_1 \dot{I}_1 \pm \mathrm{j}\omega M \dot{I}_2 \\[4pt]
\dot{U}_2 = \mathrm{j}\omega L_2 \dot{I}_2 \pm \mathrm{j}\omega M \dot{I}_1
\end{cases}
$$

式中 $\mathrm{j}\omega L_1 \dot{I}_1, \mathrm{j}\omega L_2 \dot{I}_2$ 为自感电压，$\pm\mathrm{j}\omega M \dot{I}_2, \pm\mathrm{j}\omega M \dot{I}_1$ 为互感电压，$X_M = \omega M$ 称为**互感抗**。

### 11.1.2 磁耦合系数

用**耦合系数** $k$ 表征两线圈磁耦合的紧密程度：

$$
k = \frac{M}{\sqrt{L_1 L_2}} = \sqrt{\frac{\Phi_{12}\Phi_{21}}{\Phi_{11}\Phi_{22}}}, \qquad 0 \le k \le 1
$$

- **物理约束**：互感不大于两自感的几何平均值，亦不大于算术平均值：

$$
M \le \sqrt{L_1 L_2} \le \frac{L_1 + L_2}{2}, \qquad X_M = k\sqrt{X_{L1} X_{L2}}
$$

??? note "教材公式推导：耦合电感磁场储能 $W_{\mathrm{m}}$ 与 $k = M/\sqrt{L_1 L_2} \le 1$ 严格证明"
    设两耦合线圈初始电流为零，先后将电流从 $0$ 建立到终值 $i_1, i_2$：

    1. **第一步**：保持 $i_2 = 0$，将 $i_1$ 从 $0$ 增至 $i_1$。此时 $u_1 = L_1\dfrac{\mathrm{d}i_1}{\mathrm{d}t}$，消耗（储存）的能量为：

    $$
    W_1 = \int_0^{t_1} u_1 i_1\,\mathrm{d}t = \int_0^{i_1} L_1 i_1'\,\mathrm{d}i_1' = \frac{1}{2}L_1 i_1^2
    $$

    2. **第二步**：保持 $i_1$ 恒定不变（$\dfrac{\mathrm{d}i_1}{\mathrm{d}t}=0$），将 $i_2$ 从 $0$ 增至 $i_2$。此时线圈 2 电压 $u_2 = L_2\dfrac{\mathrm{d}i_2}{\mathrm{d}t}$，而线圈 1 亦感应出互感电压 $u_1 = \pm M\dfrac{\mathrm{d}i_2}{\mathrm{d}t}$（两电流同进同名端取 $+$，否则取 $-$），两端口共输入能量：

    $$
    W_2 = \int_{t_1}^{t_2} (u_1 i_1 + u_2 i_2)\,\mathrm{d}t = \int_0^{i_2} \bigl(\pm M i_1 + L_2 i_2'\bigr)\,\mathrm{d}i_2' = \pm M i_1 i_2 + \frac{1}{2}L_2 i_2^2
    $$

    合并得线性耦合电感总磁场储能：

    $$
    W_{\mathrm{m}}(i_1, i_2) = W_1 + W_2 = \frac{1}{2}L_1 i_1^2 + \frac{1}{2}L_2 i_2^2 \pm M i_1 i_2
    $$

    3. **耦合系数上界证明**：无源线性耦合电感在任意实数电流 $(i_1, i_2)$ 下的储能必为非负（$W_{\mathrm{m}} \ge 0$）。对上式关于 $i_1$ 配方：

    $$
    W_{\mathrm{m}} = \frac{1}{2}L_1\left(i_1 \pm \frac{M}{L_1}i_2\right)^2 + \frac{1}{2}\left(L_2 - \frac{M^2}{L_1}\right)i_2^2 \ge 0
    $$

    由于该不等式对任意 $i_1, i_2$ 恒成立（特别取 $i_1 = \mp \dfrac{M}{L_1}i_2$ 时第一项为零），必有：

    $$
    L_2 - \frac{M^2}{L_1} \ge 0 \implies M^2 \le L_1 L_2 \implies k = \frac{M}{\sqrt{L_1 L_2}} \le 1
    $$

- **耦合程度分类**：
  - $k = 1$：**全耦合**（无漏磁通，$\Phi_{12}=\Phi_{22}$ 且 $\Phi_{21}=\Phi_{11}$）；
  - $0.5 < k < 1$：**紧耦合**（如铁心变压器）；
  - $0 < k \le 0.5$：**松耦合**（如空心变压器、高频选频线圈）。

### 11.1.3 同名端的概念

由于实际耦合线圈被封装，无法直观看出绕向与相对位置，电路模型用圆点“$\bullet$”、星号“$*$”或“$\triangle$”标注**同名端**（多组互感须用不同符号区分）：

1. **双线圈通流定义**：若 $i_1, i_2$ 同时从两线圈的某对端钮流入时，互感磁通与自感磁通方向相同（磁通增强），则该对端钮为同名端。
2. **单线圈开路定义**：当电流从线圈 1 某端流入（增大）时，在线圈 2 感应出的互感电压参考正极性端与该流入端互为同名端。

**互感电压正负号判定法则**：
- 两电流**同时流入（或同时流出）**同名端，且两线圈电压电流均关联 $\Rightarrow$ 互感项取 **`+`**；否则取 **`-`**。
- 若看单一互感电压（如求 $u_{21}$）：$i_1$ 的流入端与 $u_{21}$ 的“$+$”极性端**同为同名端（或同为非同名端）** $\Rightarrow$ 取 **`+`**，否则取 **`-`**。

**同名端实验测定**：
- **直流冲击法**：线圈 1 经开关接直流源（正极接 1 端），线圈 2 接指针式直流电压表（正表笔接 3 端）。合闸瞬间 $i_1$ 增大，若指针**正偏**，则 1 与 3 为同名端；若**反偏**，则 1 与 4 为同名端。
- **交流串联法**：分别测顺串与反串电流，因 $L_{\text{顺}} > L_{\text{反}}$，电流小者为顺串（连接处为异名端）。

---

## 11.2 含耦合电感电路的分析

### 11.2.1 两耦合电感线圈的串联

<figure class="ed-figure" markdown="span">
  ![图 11-1 教材原图：耦合电感的顺接串联、反接串联与同侧/异侧并联](../../assets/circuits/ch11/ct11-01-dots-series-parallel.png)
  <figcaption>图 11-1 教材原图：耦合电感线圈的顺接/反接串联（上、中）与同侧/异侧并联（下）（《电路分析》第 2 版）</figcaption>
</figure>

- **顺接串联**（异名端相连，电流同进同名端）：$L_{\text{顺}} = L_1 + L_2 + 2M$
- **反接串联**（同名端相连，电流一进一出同名端）：$L_{\text{反}} = L_1 + L_2 - 2M$

**互感 $M$ 的串联测量公式**（例 11-1 核心）：

$$
M = \frac{L_{\text{顺}} - L_{\text{反}}}{4} = \frac{X_{\text{顺}} - X_{\text{反}}}{4\omega}
$$

### 11.2.2 两耦合电感线圈的并联

- **同侧并联**（同名端相接并联）：$L_{\text{同}} = \dfrac{L_1 L_2 - M^2}{L_1 + L_2 - 2M}$
- **异侧并联**（异名端相接并联）：$L_{\text{异}} = \dfrac{L_1 L_2 - M^2}{L_1 + L_2 + 2M}$

??? note "教材公式推导：耦合电感串联与并联等效电感 $L_{\mathrm{eq}}$ 的严格消元推导"
    1. **串联等效电感**：两线圈流过同一电流 $\dot{I}$，顺串时 $\dot{I}$ 同进同名端（取 $+$），反串时一进一出同名端（取 $-$）：

    $$
    \dot{U} = \dot{U}_1 + \dot{U}_2 = (\mathrm{j}\omega L_1 \dot{I} \pm \mathrm{j}\omega M\dot{I}) + (\mathrm{j}\omega L_2\dot{I} \pm \mathrm{j}\omega M\dot{I}) = \mathrm{j}\omega(L_1 + L_2 \pm 2M)\dot{I}
    $$

    故 $L_{\text{eq}} = L_1 + L_2 \pm 2M$。

    2. **并联等效电感**：两线圈两端电压相等（$\dot{U}_1 = \dot{U}_2 = \dot{U}$），总电流 $\dot{I} = \dot{I}_1 + \dot{I}_2$。同侧并联时两支路电流同进同名端（互感取 $+$），异侧并联时一进一出（互感取 $-$）：

    $$
    \begin{cases}
    \mathrm{j}\omega L_1\dot{I}_1 \pm \mathrm{j}\omega M\dot{I}_2 = \dot{U} \\[4pt]
    \pm\mathrm{j}\omega M\dot{I}_1 + \mathrm{j}\omega L_2\dot{I}_2 = \dot{U}
    \end{cases}
    $$

    由克拉默法则解出 $\dot{I}_1, \dot{I}_2$（系数组行列式 $\Delta = (\mathrm{j}\omega)^2(L_1 L_2 - M^2)$）：

    $$
    \dot{I}_1 = \frac{(L_2 \mp M)\dot{U}}{\mathrm{j}\omega(L_1 L_2 - M^2)}, \qquad \dot{I}_2 = \frac{(L_1 \mp M)\dot{U}}{\mathrm{j}\omega(L_1 L_2 - M^2)}
    $$

    两式相加求总电流 $\dot{I} = \dot{I}_1 + \dot{I}_2 = \dfrac{L_1 + L_2 \mp 2M}{\mathrm{j}\omega(L_1 L_2 - M^2)}\dot{U}$，取端口复阻抗 $\dfrac{\dot{U}}{\dot{I}} = \mathrm{j}\omega L_{\text{eq}}$ 立得：

    $$
    L_{\text{eq}} = \frac{L_1 L_2 - M^2}{L_1 + L_2 \mp 2M}
    $$

    （同侧并联取减号“$-$”，异侧并联取加号“$+$”）。

| 连接方式 | 接线特征 | 等效电感 $L_{\text{eq}}$ | 物理约束与特点 |
| :--- | :--- | :--- | :--- |
| **顺接串联** | 异名端相接 | $L_1 + L_2 + 2M$ | 磁通相助，$L_{\text{eq}}$ 最大 |
| **反接串联** | 同名端相接 | $L_1 + L_2 - 2M$ | 磁通相消，$L_1+L_2 \ge 2M$ |
| **同侧并联** | 同名端并接 | $\dfrac{L_1 L_2 - M^2}{L_1 + L_2 - 2M}$ | 若 $L_1=L_2=L$，化简为 $\dfrac{L+M}{2}$ |
| **异侧并联** | 异名端并接 | $\dfrac{L_1 L_2 - M^2}{L_1 + L_2 + 2M}$ | 若 $L_1=L_2=L$，化简为 $\dfrac{L-M}{2}$ |

### 11.2.3 两耦合电感线圈的受控源等效去耦

<figure class="ed-figure" markdown="span">
  ![图 11-2 教材原图：两耦合电感线圈的受控电压源等效去耦电路](../../assets/circuits/ch11/ct11-02-ctrl-src-decouple.png)
  <figcaption>图 11-2 教材原图：不同同名端位置下耦合电感的受控源等效去耦电路（《电路分析》第 2 版）</figcaption>
</figure>

将两线圈的互感电压项等效为串联在各自支路中的**电流控制电压源（CCVS）**：

- 线圈 1 替换为 $L_1$ 与受控电压源 $\pm\mathrm{j}\omega M \dot{I}_2$ 串联；
- 线圈 2 替换为 $L_2$ 与受控电压源 $\pm\mathrm{j}\omega M \dot{I}_1$ 串联。
- **适用范围**：**任意拓扑**（无论两线圈有无公共连接点均可使用），去耦后可直接沿用含受控源正弦稳态电路的一切方法。

### 11.2.4 两耦合电感线圈的 T 形等效去耦

<figure class="ed-figure" markdown="span">
  ![图 11-3 教材原图：同名端相连与异名端相连耦合电感的 T 形等效去耦电路](../../assets/circuits/ch11/ct11-03-t-decouple.png)
  <figcaption>图 11-3 教材原图：同名端/异名端相连的耦合电感及其 T 形等效去耦电路（《电路分析》第 2 版）</figcaption>
</figure>

当两耦合电感具有**一个公共连接端**（构成三端网络）时，可直接替换为无互感的 T 形电感网络：

??? note "教材公式推导：T 形等效去耦电路的恒等变换证明"
    以**同名端（同侧）相连**为例（图 11-3 上）：两端口电流 $i_1, i_2$ 均从非公共端流入（即同时流入各自异名端，等同于同时流入同名端），其端口方程为：

    $$
    \begin{cases}
    u_1 = L_1\dfrac{\mathrm{d}i_1}{\mathrm{d}t} + M\dfrac{\mathrm{d}i_2}{\mathrm{d}t} \\[6pt]
    u_2 = M\dfrac{\mathrm{d}i_1}{\mathrm{d}t} + L_2\dfrac{\mathrm{d}i_2}{\mathrm{d}t}
    \end{cases}
    $$

    将第一式凑项 $\pm M\dfrac{\mathrm{d}i_1}{\mathrm{d}t}$、第二式凑项 $\pm M\dfrac{\mathrm{d}i_2}{\mathrm{d}t}$，作恒等变形：

    $$
    \begin{cases}
    u_1 = (L_1 - M)\dfrac{\mathrm{d}i_1}{\mathrm{d}t} + M\dfrac{\mathrm{d}(i_1 + i_2)}{\mathrm{d}t} \\[6pt]
    u_2 = (L_2 - M)\dfrac{\mathrm{d}i_2}{\mathrm{d}t} + M\dfrac{\mathrm{d}(i_1 + i_2)}{\mathrm{d}t}
    \end{cases}
    $$

    此方程恰好对应无互感 T 形网络：两串联臂分别为 $L_1 - M$ 与 $L_2 - M$，公共并联臂（流过电流 $i_1 + i_2$）为 $+M$。同理，**异名端相连**时端口方程互感项为负，凑项立得串联臂 $L_1 + M$、$L_2 + M$ 与公共臂 $-M$。

| 公共端连接方式 | 支路 1 串联臂 | 支路 2 串联臂 | 公共接地/中间臂 | 说明 |
| :--- | :---: | :---: | :---: | :--- |
| **同名端相连（同侧相连）** | $L_1 - M$ | $L_2 - M$ | $+M$ | 等效去耦后 $L_1 - M$ 或 $L_2 - M$ 可能为负 |
| **异名端相连（异侧相连）** | $L_1 + M$ | $L_2 + M$ | $-M$ | 公共臂呈现负电感 $-M$ |

> **关于“负电感”的物理解释**：去耦后出现的 $L_1 - M < 0$ 或 $-M$ 并非真实存在负电感元件，而是端口等效的数学结果。在单一角频率 $\omega$ 的正弦稳态下，负电感抗 $-\mathrm{j}\omega M$ 在数值上等效于一个容抗。

### 11.2.5 含有耦合电感线圈的电路分析

- **推荐方法**：优先采用**支路电流法**或**网孔/回路电流法**，因为互感电压是支路/网孔电流的直接线性函数，列写 KVL 方程最简洁；若存在公共端，先作 **T 形等效去耦**再串并联化简或列节点方程。
- **为何不宜直接用节点法**：耦合电感的伏安关系自然形式是 $\dot{U} = \mathbf{Z}\dot{I}$（阻抗形式），而非 $\dot{I} = \mathbf{Y}\dot{U}$。直接列节点电压方程需先对阻抗矩阵求逆，过程繁琐；只有先完成 T 形去耦后才适合使用节点电压法。

---

## 11.3 空心变压器

空心变压器以非铁磁材料为心子，耦合较松（$k$ 较小），无磁饱和与铁损，广泛用于高频电子电路与测量仪器。设一次侧自阻抗 $Z_{11} = R_1 + \mathrm{j}\omega L_1$，二次侧回路总阻抗 $Z_{22} = R_2 + \mathrm{j}\omega L_2 + Z_L = R_{22} + \mathrm{j}X_{22}$，互感阻抗 $Z_M = \mathrm{j}\omega M = \mathrm{j}X_M$。

<figure class="ed-figure" markdown="span">
  ![图 11-4 教材原图：空心变压器电路模型及一次侧引入阻抗等效电路](../../assets/circuits/ch11/ct11-04-aircore-transformer.png)
  <figcaption>图 11-4 教材原图：空心变压器电路模型（左）及一次侧等效电路（右）（《电路分析》第 2 版）</figcaption>
</figure>

取 $\dot{I}_1$ 从一次侧同名端**流入**、$\dot{I}_2$ 从二次侧同名端**流出**（工程上电源送入、负载取出的标准方向），列写回路方程：

$$
\begin{cases}
Z_{11}\dot{I}_1 - \mathrm{j}\omega M \dot{I}_2 = \dot{U}_1 \\[4pt]
-\mathrm{j}\omega M \dot{I}_1 + Z_{22}\dot{I}_2 = 0
\end{cases}
\implies
\begin{cases}
\dot{I}_1 = \dfrac{\dot{U}_1}{Z_{11} + \dfrac{(\omega M)^2}{Z_{22}}} \\[12pt]
\dot{I}_2 = \dfrac{\mathrm{j}\omega M}{Z_{11}}\dot{U}_1 \cdot \dfrac{1}{Z_{22} + \dfrac{(\omega M)^2}{Z_{11}}}
\end{cases}
$$

??? note "教材公式推导：空心变压器引入阻抗与能量传递等式证明"
    由二次侧回路方程 $-\mathrm{j}\omega M\dot{I}_1 + Z_{22}\dot{I}_2 = 0$，解得 $\dot{I}_2 = \dfrac{\mathrm{j}\omega M}{Z_{22}}\dot{I}_1$。代入一次侧方程：

    $$
    \dot{U}_1 = Z_{11}\dot{I}_1 - \mathrm{j}\omega M\left(\frac{\mathrm{j}\omega M}{Z_{22}}\dot{I}_1\right) = \left[Z_{11} - \frac{(\mathrm{j}\omega M)^2}{Z_{22}}\right]\dot{I}_1 = \left[Z_{11} + \frac{(\omega M)^2}{Z_{22}}\right]\dot{I}_1
    $$

    从而一次侧输入阻抗为 $Z_{\mathrm{in}} = Z_{11} + Z'_1$，其中引入阻抗有理化后为：

    $$
    Z'_1 = \frac{(\omega M)^2}{R_{22} + \mathrm{j}X_{22}} = \frac{(\omega M)^2 R_{22}}{R_{22}^2 + X_{22}^2} - \mathrm{j}\frac{(\omega M)^2 X_{22}}{R_{22}^2 + X_{22}^2} \triangleq R'_1 + \mathrm{j}X'_1
    $$

    **功率传递守恒检验**：由 $|\dot{I}_2| = \dfrac{\omega M}{|Z_{22}|}|\dot{I}_1| = \dfrac{\omega M}{\sqrt{R_{22}^2 + X_{22}^2}}I_1$，计算二次侧总有功功率：

    $$
    P_2 = I_2^2 R_{22} = \frac{(\omega M)^2 R_{22}}{R_{22}^2 + X_{22}^2} I_1^2 = I_1^2 R'_1
    $$

    这严格证明：引入电阻 $R'_1$ 消耗的“等效功率”恰好等于通过磁耦合传递给二次侧并被 $R_2 + R_L$ 消耗的总有功功率！

### 11.3.1 空心变压器的一次侧等效电路

二次侧通过互感反映到一次侧的等效串联阻抗称为**引入阻抗（反射阻抗）** $Z'_1$：

$$
Z'_1 = -\frac{Z_M^2}{Z_{22}} = \frac{(\omega M)^2}{Z_{22}} = \underbrace{\frac{(\omega M)^2 R_{22}}{R_{22}^2 + X_{22}^2}}_{R'_1 > 0} + \mathrm{j}\underbrace{\left(-\frac{(\omega M)^2 X_{22}}{R_{22}^2 + X_{22}^2}\right)}_{X'_1}
$$

- **引入电阻 $R'_1$ 恒为正**：$R'_1$ 吸收的有功功率 $I_1^2 R'_1 = I_2^2(R_2 + R_L)$，并未在一次侧损耗，而是通过磁场耦合传递至二次侧并被二次侧总电阻消耗。
- **引入电抗 $X'_1$ 与 $X_{22}$ 性质相反**：若二次侧呈感性（$X_{22} > 0$），反映到一次侧呈**容性**（$X'_1 < 0$）；若二次侧呈容性，反映到一次侧呈感性。
- **与同名端无关**：因表达式中含 $(\mathrm{j}\omega M)^2 = -(\omega M)^2$，改变任一线圈同名端位置**不影响**引入阻抗 $Z'_1$ 及一次侧电流 $\dot{I}_1$。

### 11.3.2 空心变压器的二次侧等效电路

从二次侧负载 $Z_L$ 端口向左看，可用**戴维宁等效电路**表示：

- **等效开路电压**：$\dot{U}_{\text{oc}} = \pm\dfrac{\mathrm{j}\omega M}{Z_{11}}\dot{U}_1$（符号由同名端决定：$\dot{U}_1$ 正端与 $\dot{U}_{\text{oc}}$ 正端互为同名端时取“$+$”，否则取“$-$”）；
- **二次侧引入阻抗**：$Z'_2 = \dfrac{(\omega M)^2}{Z_{11}}$；
- **等效输出阻抗**：$Z_i = R_2 + \mathrm{j}\omega L_2 + \dfrac{(\omega M)^2}{Z_{11}}$。

**最大功率传输条件**：调节二次侧负载 $Z_L$，当共轭匹配 $Z_L = Z_i^*$ 时负载获最大功率 $P_{L\max} = \dfrac{U_{\text{oc}}^2}{4\operatorname{Re}(Z_i)}$。

---

## 11.4 理想变压器

### 11.4.1 理想变压器的定义

理想变压器是紧耦合铁心变压器的理想化模型，需同时满足 **3 个理想条件**：

1. **无损耗**：线圈电阻 $R_1 = R_2 = 0$，无铁损；
2. **全耦合**：耦合系数 $k = 1$（$M = \sqrt{L_1 L_2}$，无漏磁通）；
3. **电感无穷大**：$L_1 \to \infty, L_2 \to \infty$，但自感比满足 $\dfrac{L_1}{L_2} = \left(\dfrac{N_1}{N_2}\right)^2 = n^2$（常数）。

定义**匝数比（变比）** $n = \dfrac{N_1}{N_2}$（注意审题时核对图纸标注是 $n:1$ 还是 $1:n$）。

### 11.4.2 理想变压器的特性

对任意时变波形（正弦或非正弦），理想变压器满足纯代数约束（**对直流不适用**，因直流无电磁感应）：

$$
\begin{cases}
u_1(t) = \pm n\, u_2(t) \\[4pt]
i_1(t) = \mp \dfrac{1}{n}\, i_2(t)
\end{cases}
\qquad \Longleftrightarrow \qquad
\begin{cases}
\dot{U}_1 = \pm n\, \dot{U}_2 \\[4pt]
\dot{I}_1 = \mp \dfrac{1}{n}\, \dot{I}_2
\end{cases}
$$

- **符号判定口诀**：
  - **电压看极性**：$\dot{U}_1, \dot{U}_2$ 的“$+$”参考极性**同在同名端**（或同在非同名端）取 **`+`**，否则取 **`-`**；
  - **电流看流向**：$\dot{I}_1, \dot{I}_2$ **一进一出**同名端取 **`+`**，**同进或同出**同名端取 **`-`**。
- **功率与储能特性**：瞬时吸收功率 $p(t) = u_1 i_1 + u_2 i_2 = 0$，总储能 $W(t) = 0$。理想变压器**既不消耗能量，也不储存能量**，仅起电压、电流与阻抗变换作用。

### 11.4.3 理想变压器的阻抗变换性质

<figure class="ed-figure" markdown="span">
  ![图 11-5 教材原图：理想变压器模型及阻抗、电源折合等效电路](../../assets/circuits/ch11/ct11-05-ideal-xfmr-reflect.png)
  <figcaption>图 11-5 教材原图：理想变压器电路符号（上）、阻抗双向折合（中）及含源一次侧折合至二次侧（下）（《电路分析》第 2 版）</figcaption>
</figure>

??? note "教材公式推导：由耦合电感极限导出理想变压器 VCR 与阻抗折合 $Z_i = n^2 Z_L$"
    1. **由耦合电感取极限导理想变压器方程**：在无损耗（$R_1=R_2=0$）且全耦合（$M=\sqrt{L_1 L_2}$，$\sqrt{L_1/L_2}=N_1/N_2=n$）条件下，设 $\dot{I}_1, \dot{I}_2$ 同进同名端：

    $$
    \dot{U}_1 = \mathrm{j}\omega L_1 \dot{I}_1 + \mathrm{j}\omega\sqrt{L_1 L_2}\dot{I}_2 = \mathrm{j}\omega\sqrt{L_1}\bigl(\sqrt{L_1}\dot{I}_1 + \sqrt{L_2}\dot{I}_2\bigr)
    $$

    $$
    \dot{U}_2 = \mathrm{j}\omega\sqrt{L_1 L_2}\dot{I}_1 + \mathrm{j}\omega L_2\dot{I}_2 = \mathrm{j}\omega\sqrt{L_2}\bigl(\sqrt{L_1}\dot{I}_1 + \sqrt{L_2}\dot{I}_2\bigr)
    $$

    两式相除直接消去公因式得变压关系：$\dfrac{\dot{U}_1}{\dot{U}_2} = \sqrt{\dfrac{L_1}{L_2}} = n \implies \dot{U}_1 = n\dot{U}_2$。

    将第二式改写为 $\dot{I}_1 + \dfrac{1}{n}\dot{I}_2 = \dfrac{\dot{U}_2}{\mathrm{j}\omega\sqrt{L_1 L_2}}$；令 $L_1, L_2 \to \infty$（且 $\dot{U}_2$ 为有限值），右边趋于 $0$，立得变流关系：

    $$
    \dot{I}_1 = -\frac{1}{n}\dot{I}_2
    $$

    2. **阻抗折合证明**：二次侧接负载 $Z_L$，按图 11-5（中左）参考方向有 $\dot{U}_2 = -Z_L\dot{I}_2$（因 $\dot{I}_2$ 流入变压器、流出负载），结合 $\dot{U}_1 = n\dot{U}_2$、$\dot{I}_1 = -\dot{I}_2/n$：

    $$
    Z_i = \frac{\dot{U}_1}{\dot{I}_1} = \frac{n\dot{U}_2}{-\dot{I}_2 / n} = n^2\left(\frac{\dot{U}_2}{-\dot{I}_2}\right) = n^2 Z_L
    $$

    同理，一次侧接阻抗 $Z_1$ 与电压源 $\dot{U}_S$ 时，从二次侧看入的开路电压为 $\dot{U}_{2\mathrm{oc}} = \dot{U}_S / n$，等效输出阻抗 $Z_o = Z_1 / n^2$（如图 11-5 下）。

| 折合方向 | 折合后等效阻抗 | 折合后独立电压源 / 电流源 | 核心特点 |
| :--- | :---: | :---: | :--- |
| **二次侧 $\rightarrow$ 一次侧**（向 $n$ 侧折合） | $Z_i = n^2 Z_L$ | $\dot{U}'_{S2} = \pm n\dot{U}_{S2},\quad \dot{I}'_{S2} = \mp \dfrac{1}{n}\dot{I}_{S2}$ | 阻抗模扩大 $n^2$ 倍，**阻抗角不变** |
| **一次侧 $\rightarrow$ 二次侧**（向 $1$ 侧折合） | $Z_o = \dfrac{1}{n^2} Z_1$ | $\dot{U}'_{S1} = \pm \dfrac{1}{n}\dot{U}_{S1},\quad \dot{I}'_{S1} = \mp n\dot{I}_{S1}$ | 阻抗模缩小为 $1/n^2$，**阻抗角不变** |

> **工程应用（阻抗匹配）**：当信号源内阻 $R_S$ 与纯阻性负载 $R_L$ 不相等时，通过变比 $n = \sqrt{R_S / R_L}$ 的理想变压器使 $Z_i = n^2 R_L = R_S$，实现最大功率传输。

**空心变压器 vs. 理想变压器对比**：

| 比较维度 | 空心变压器 | 理想变压器 |
| :--- | :--- | :--- |
| **磁心与耦合** | 非铁磁心，松耦合（$k < 1$） | 理想铁心模型，全耦合（$k = 1$）且 $L_1, L_2 \to \infty$ |
| **频率相关性** | 强相关（$Z_M = \mathrm{j}\omega M$） | 变换关系与频率无关（仅排除直流） |
| **端口阻抗变换** | 引入阻抗 $Z'_1 = \dfrac{(\omega M)^2}{Z_{22}}$（感容反转） | 折合阻抗 $Z_i = n^2 Z_L$（性质与阻抗角不变） |
| **能量特性** | 自身绕组耗能（$R_1, R_2$）且磁场储能 | 不耗能、不储能（$p \equiv 0$） |

---

## 典型解题思路与分析步骤

1. **含普通耦合电感电路**：
   - **Step 1**：标定各支路电流参考方向，依据同名端判定互感电压符号；
   - **Step 2**：若两线圈有公共端，优先作 **T 形等效去耦**，化为常规无互感电路后用串并联、戴维宁或节点法求解；若无公共端，直接列**网孔/回路电流方程**（或作受控源等效去耦）；
   - **Step 3**：求端口输入阻抗 $Z_{\text{in}}$ 时，可用加压求流法（外加 $\dot{U}$ 求 $\dot{I}$）。
2. **空心变压器电路**：
   - 求一次侧电流、输入阻抗、效率 $\eta = \dfrac{I_2^2 R_L}{I_1^2(R_1 + R'_1)}$ $\rightarrow$ 直接套用**一次侧等效电路**（计算 $Z'_1 = (\omega M)^2 / Z_{22}$）；
   - 求二次侧负载电流、电压或最大功率匹配 $\rightarrow$ 直接套用**二次侧戴维宁等效电路**（求 $\dot{U}_{\text{oc}}$ 与 $Z_i = R_2 + \mathrm{j}\omega L_2 + (\omega M)^2 / Z_{11}$）。
3. **理想变压器电路**：
   - **单侧有源、另一侧纯无源**：优先用**阻抗折合**（$Z_i = n^2 Z_L$）消去变压器；
   - **两侧均有独立源或跨接元件**：保留变压器，列回路/节点方程并补充约束 $\dot{U}_1 = \pm n\dot{U}_2, \dot{I}_1 = \mp \dot{I}_2 / n$；若仅求一侧负载最大功率，将含源侧先戴维宁等效，再折合求变比 $n$。

??? example "教材典型例题速览（例 11-1 与例 11-6）"
    **1. 顺/反串实验测互感 $M$（教材例 11-1）**
    两互感线圈串联接于 $220\mathrm{V}$、$50\mathrm{Hz}$ 正弦电源：顺串时测得 $I = 2.5\mathrm{A}, P = 62.5\mathrm{W}$；反串时测得 $P' = 250\mathrm{W}$。求互感 $M$。

    - **解**：顺串与反串总电阻不变，$R = P / I^2 = 62.5 / 2.5^2 = 10\,\Omega$；
    - 顺串总感抗 $X = \sqrt{(U/I)^2 - R^2} = \sqrt{88^2 - 10^2} \approx 87.4\,\Omega$；
    - 反串电流 $I' = \sqrt{P'/R} = 5\mathrm{A}$，反串总感抗 $X' = \sqrt{(220/5)^2 - 10^2} \approx 42.8\,\Omega$；
    - 由 $X - X' = 4\omega M$ 得 $M = \dfrac{87.4 - 42.8}{4 \times 314} \approx 35.5\mathrm{mH}$。

    **2. 空心变压器二次侧最大功率匹配（教材例 11-6）**
    已知 $R_1 = 2\,\Omega, R_2 = 1\,\Omega, L_1 = 2\mathrm{H}, L_2 = 1\mathrm{H}, M = 0.5\mathrm{H}$，激励 $u_1 = \sqrt{2}\cos t\text{ (V)}$（$\omega = 1\mathrm{rad/s}$），求二次侧负载 $Z_L$ 为何值时获最大功率。

    - **解**：$\dot{U}_1 = 1\angle 0^\circ\text{ V}$，$Z_{11} = 2 + \mathrm{j}2\,\Omega$，二次侧戴维宁参数：

    $$
    \dot{U}_{\text{oc}} = \frac{\mathrm{j}0.5}{2 + \mathrm{j}2}\cdot 1 = 0.177\angle 45^\circ\text{ V}, \qquad Z_i = (1 + \mathrm{j}1) + \frac{0.5^2}{2 + \mathrm{j}2} = 1.0625 + \mathrm{j}0.9375\,\Omega
    $$

    - 共轭匹配条件 $Z_L = Z_i^* = 1.0625 - \mathrm{j}0.9375\,\Omega$，最大功率 $P_{L\max} = \dfrac{0.177^2}{4 \times 1.0625} \approx 7.37\mathrm{mW}$。

!!! warning "高频易错点"
    1. **同名端符号混淆**：误以为“电压关联方向一致就取正”，忽略了电流是否同进同名端；**理想变压器的电压与电流符号规则相反**（电压同极性取 $+$，电流同流入取 $-$），切勿套错。
    2. **错用节点法与错拆公共端**：未经去耦直接对耦合电感列节点方程极易出错；T 形去耦**仅在两线圈直接相连存在公共端时有效**，且去耦后节点电压与原公共端内部支路电流需重新核对。
    3. **引入阻抗漏写反号或平方**：$Z'_1 = \dfrac{(\omega M)^2}{Z_{22}}$ 分子是实数 $(\omega M)^2$（由 $-(\mathrm{j}\omega M)^2$ 化简而来），若误写成 $\dfrac{(\mathrm{j}\omega M)^2}{Z_{22}}$ 会导致引入电阻变负！
    4. **理想变压器变比 $n$ 的方向搞反**：务必看清图中标注是 $n:1$（$U_1/U_2 = n$）还是 $1:n$（$U_1/U_2 = 1/n$）；折合规律可记口诀：“**向匝数多的一侧折合，阻抗变大（乘 $n^2$），电流变小（除 $n$）**”。
    5. **互感上限检验**：检查题目或计算结果是否满足 $M \le \sqrt{L_1 L_2}$（即 $k \le 1$），全耦合时 $L_1 L_2 - M^2 = 0$，某些分母含 $L_1 L_2 - M^2$ 的电路条件将失效。

---

## 本章核心公式速查

| 知识点 | 核心公式 | 备注 |
| :--- | :--- | :--- |
| **耦合电感相量方程** | $\dot{U}_1 = \mathrm{j}\omega L_1\dot{I}_1 \pm \mathrm{j}\omega M\dot{I}_2,\quad \dot{U}_2 = \mathrm{j}\omega L_2\dot{I}_2 \pm \mathrm{j}\omega M\dot{I}_1$ | 关联参考方向；同进同名端取 $+$ |
| **耦合系数** | $k = \dfrac{M}{\sqrt{L_1 L_2}} = \dfrac{X_M}{\sqrt{X_{L1}X_{L2}}} \in [0, 1]$ | $k=1$ 全耦合 |
| **顺串 / 反串等效电感** | $L_{\text{顺}} = L_1 + L_2 + 2M,\quad L_{\text{反}} = L_1 + L_2 - 2M$ | $M = \dfrac{L_{\text{顺}} - L_{\text{反}}}{4}$ |
| **同侧 / 异侧并联电感** | $L_{\text{同}} = \dfrac{L_1 L_2 - M^2}{L_1 + L_2 - 2M},\quad L_{\text{异}} = \dfrac{L_1 L_2 - M^2}{L_1 + L_2 + 2M}$ | 需满足 $M \le \sqrt{L_1 L_2}$ |
| **T 形等效去耦** | 同名端相连：$(L_1 - M,\, L_2 - M,\, +M)$；异名端相连：$(L_1 + M,\, L_2 + M,\, -M)$ | 须存在公共端 |
| **空心变压器引入阻抗** | $Z'_1 = \dfrac{(\omega M)^2}{Z_{22}} = R'_1 + \mathrm{j}X'_1,\quad Z'_2 = \dfrac{(\omega M)^2}{Z_{11}}$ | $R'_1 > 0$，$X'_1$ 与 $X_{22}$ 异号 |
| **空心变压器二次侧开路电压** | $\dot{U}_{\text{oc}} = \pm \dfrac{\mathrm{j}\omega M}{Z_{11}}\dot{U}_1$ | 符号取决于同名端 |
| **理想变压器特性** | $\dot{U}_1 = \pm n\dot{U}_2,\quad \dot{I}_1 = \mp \dfrac{1}{n}\dot{I}_2,\quad n = \dfrac{N_1}{N_2}$ | $p = u_1 i_1 + u_2 i_2 = 0$ |
| **理想变压器阻抗变换** | $Z_i = n^2 Z_L$（折合到 $n$ 侧）；$Z_o = \dfrac{1}{n^2} Z_1$（折合到 $1$ 侧） | 仅变模值，不变阻抗角 |
