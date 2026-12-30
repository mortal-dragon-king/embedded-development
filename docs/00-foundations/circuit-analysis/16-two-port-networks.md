# 第16章 二端口网络分析

!!! abstract "本章定位与核心脉络"
    实际工程中大量模块（滤波器、衰减器、变压器、晶体管小信号模型、传输线节）只关心输入口与输出口之间的外特性，而无需关心内部支路细节。本章围绕**内部不含独立电源、无初始储能的线性松弛二端口网络**，建立 $Z$、$Y$、$T$、$H$ 四套端口特性参数体系，讨论特性阻抗与全匹配、互易/非互易等效电路、级联/并联/串联模块化组合，以及无端接与有端接二端口的网络函数。

---

## 16.1 二端口网络及其分类

### 16.1.1 端口条件与定义

一个引出 4 个端子（$1\text{-}1'$ 与 $2\text{-}2'$）的网络 $N$，只有在**任意时刻**都满足**端口条件**：

$$
\dot{I}_1 = \dot{I}_1', \qquad \dot{I}_2 = \dot{I}_2'
$$

才称为**二端口网络**（Two-Port Network）；若不满足端口条件，则只能称为一般的**四端网络**。

- **标准参考方向约定**：输入端口电流 $\dot{I}_1$ 从端钮 $1$ 流入（从 $1'$ 流出），输出端口电流 $\dot{I}_2$ 从端钮 $2$ 流入（从 $2'$ 流出），电压 $\dot{U}_1$、$\dot{U}_2$ 分别取上正下负（与各自端口电流成**关联参考方向**）。

### 16.1.2 常见分类

- **按元件与网络性质**：线性/非线性、时变/非时变、集总/分布参数、无源/有源、**互易（双向）**与**非互易（单向）**。
- **按结构形态**：对称/非对称、平衡/非平衡、$\text{L}$ 形、$\text{T}$ 形、$\Pi$ 形、$\text{X}$ 形（桥形/格子形）。
- **松弛 vs. 非松弛**：内部不含独立电源且无初始储能的称为**松弛二端口网络**；非松弛二端口可分解为松弛二端口与端口附加独立源的组合。

---

## 16.2 二端口网络的端口特性方程及其参数

端口变量共有 4 个（$\dot{U}_1, \dot{I}_1, \dot{U}_2, \dot{I}_2$），任选 2 个为自变量（激励）、另 2 个为因变量（响应），共有 $C_4^2 = 6$ 种组合，工程与教材重点掌握以下 **4 套核心参数**。

### 16.2.1 四大参数方程与物理含义总表

| 参数体系 | 方程组（矩阵形式） | 各参数定义与测试条件 | 互易条件 | 对称条件（在互易基础上） |
| :--- | :--- | :--- | :---: | :---: |
| **开路阻抗参数（$Z$）** | $\begin{bmatrix}\dot{U}_1 \\ \dot{U}_2\end{bmatrix} = \begin{bmatrix}Z_{11} & Z_{12} \\ Z_{21} & Z_{22}\end{bmatrix}\begin{bmatrix}\dot{I}_1 \\ \dot{I}_2\end{bmatrix}$ | $Z_{11}=\left.\dfrac{\dot{U}_1}{\dot{I}_1}\right\rvert_{\dot{I}_2=0}$，$Z_{12}=\left.\dfrac{\dot{U}_1}{\dot{I}_2}\right\rvert_{\dot{I}_1=0}$，$Z_{21}=\left.\dfrac{\dot{U}_2}{\dot{I}_1}\right\rvert_{\dot{I}_2=0}$，$Z_{22}=\left.\dfrac{\dot{U}_2}{\dot{I}_2}\right\rvert_{\dot{I}_1=0}$ | $Z_{12}=Z_{21}$ | $Z_{11}=Z_{22}$ |
| **短路导纳参数（$Y$）** | $\begin{bmatrix}\dot{I}_1 \\ \dot{I}_2\end{bmatrix} = \begin{bmatrix}Y_{11} & Y_{12} \\ Y_{21} & Y_{22}\end{bmatrix}\begin{bmatrix}\dot{U}_1 \\ \dot{U}_2\end{bmatrix}$ | $Y_{11}=\left.\dfrac{\dot{I}_1}{\dot{U}_1}\right\rvert_{\dot{U}_2=0}$，$Y_{12}=\left.\dfrac{\dot{I}_1}{\dot{U}_2}\right\rvert_{\dot{U}_1=0}$，$Y_{21}=\left.\dfrac{\dot{I}_2}{\dot{U}_1}\right\rvert_{\dot{U}_2=0}$，$Y_{22}=\left.\dfrac{\dot{I}_2}{\dot{U}_2}\right\rvert_{\dot{U}_1=0}$ | $Y_{12}=Y_{21}$ | $Y_{11}=Y_{22}$ |
| **传输参数（$T$ / $ABCD$）** | $\begin{bmatrix}\dot{U}_1 \\ \dot{I}_1\end{bmatrix} = \begin{bmatrix}A & B \\ C & D\end{bmatrix}\begin{bmatrix}\dot{U}_2 \\ -\dot{I}_2\end{bmatrix}$ | $A=\left.\dfrac{\dot{U}_1}{\dot{U}_2}\right\rvert_{\dot{I}_2=0}$，$B=\left.\dfrac{\dot{U}_1}{-\dot{I}_2}\right\rvert_{\dot{U}_2=0}$，$C=\left.\dfrac{\dot{I}_1}{\dot{U}_2}\right\rvert_{\dot{I}_2=0}$，$D=\left.\dfrac{\dot{I}_1}{-\dot{I}_2}\right\rvert_{\dot{U}_2=0}$ | $\Delta_T = AD-BC = 1$ | $A = D$ |
| **混合参数（$H$）** | $\begin{bmatrix}\dot{U}_1 \\ \dot{I}_2\end{bmatrix} = \begin{bmatrix}H_{11} & H_{12} \\ H_{21} & H_{22}\end{bmatrix}\begin{bmatrix}\dot{I}_1 \\ \dot{U}_2\end{bmatrix}$ | $H_{11}=\left.\dfrac{\dot{U}_1}{\dot{I}_1}\right\rvert_{\dot{U}_2=0}$，$H_{12}=\left.\dfrac{\dot{U}_1}{\dot{U}_2}\right\rvert_{\dot{I}_1=0}$，$H_{21}=\left.\dfrac{\dot{I}_2}{\dot{I}_1}\right\rvert_{\dot{U}_2=0}$，$H_{22}=\left.\dfrac{\dot{I}_2}{\dot{U}_2}\right\rvert_{\dot{I}_1=0}$ | $H_{12}=-H_{21}$ | $\Delta_H = H_{11}H_{22}-H_{12}H_{21} = 1$ |

!!! tip "特殊二端口参数存在性"
    并非所有二端口网络都同时存在四套参数：
    - **理想变压器**（$\dot{U}_1=n\dot{U}_2,\ \dot{I}_1=-\frac{1}{n}\dot{I}_2$）：不存在 $Z$ 和 $Y$ 参数，但存在 $T=\begin{bmatrix}n & 0 \\ 0 & 1/n\end{bmatrix}$ 与 $H=\begin{bmatrix}0 & n \\ -n & 0\end{bmatrix}$。
    - **单个串联阻抗 $Z_0$**：不存在 $Z$ 参数（$\dot{I}_1=-\dot{I}_2$ 不独立），但存在 $Y$ 与 $T=\begin{bmatrix}1 & Z_0 \\ 0 & 1\end{bmatrix}$。
    - **单个并联导纳 $Y_0$**：不存在 $Y$ 参数（$\dot{U}_1=\dot{U}_2$ 不独立），但存在 $Z$ 与 $T=\begin{bmatrix}1 & 0 \\ Y_0 & 1\end{bmatrix}$。

### 16.2.2 典型基本单元的参数速查

- **$\text{T}$ 形网络**（串联臂 $Z_1, Z_2$，并联臂 $Z_3$）：$Z_{11}=Z_1+Z_3,\ Z_{12}=Z_{21}=Z_3,\ Z_{22}=Z_2+Z_3$。
- **$\Pi$ 形网络**（并联臂 $Y_1, Y_2$，串联臂 $Y_3$）：$Y_{11}=Y_1+Y_3,\ Y_{12}=Y_{21}=-Y_3,\ Y_{22}=Y_2+Y_3$。
- **对称 $\text{X}$ 形网络**（直通臂 $Z_1$，交叉臂 $Z_2$）：$Z_{11}=Z_{22}=\dfrac{Z_1+Z_2}{2},\ Z_{12}=Z_{21}=\dfrac{Z_2-Z_1}{2}$。
- **双极结型晶体管（BJT）低频小信号模型**：最常使用 $H$ 参数（$h_{ie}=H_{11}$ 输入阻抗，$h_{re}=H_{12}$ 电压反馈系数，$h_{fe}=H_{21}=\beta$ 电流放大倍数，$h_{oe}=H_{22}$ 输出电导）。

### 16.2.3 四种参数之间的互换关系

记行列式 $\Delta_Z=Z_{11}Z_{22}-Z_{12}Z_{21}$，$\Delta_Y=Y_{11}Y_{22}-Y_{12}Y_{21}$，$\Delta_T=AD-BC$，$\Delta_H=H_{11}H_{22}-H_{12}H_{21}$：

| 目标 \ 已知 | 用 $Z$ 表示 | 用 $Y$ 表示 | 用 $T$ 表示 | 用 $H$ 表示 |
| :---: | :---: | :---: | :---: | :---: |
| **$Z$** | $\begin{bmatrix}Z_{11} & Z_{12} \\ Z_{21} & Z_{22}\end{bmatrix}$ | $\dfrac{1}{\Delta_Y}\begin{bmatrix}Y_{22} & -Y_{12} \\ -Y_{21} & Y_{11}\end{bmatrix}$ | $\dfrac{1}{C}\begin{bmatrix}A & \Delta_T \\ 1 & D\end{bmatrix}$ | $\dfrac{1}{H_{22}}\begin{bmatrix}\Delta_H & H_{12} \\ -H_{21} & 1\end{bmatrix}$ |
| **$Y$** | $\dfrac{1}{\Delta_Z}\begin{bmatrix}Z_{22} & -Z_{12} \\ -Z_{21} & Z_{11}\end{bmatrix}$ | $\begin{bmatrix}Y_{11} & Y_{12} \\ Y_{21} & Y_{22}\end{bmatrix}$ | $\dfrac{1}{B}\begin{bmatrix}D & -\Delta_T \\ -1 & A\end{bmatrix}$ | $\dfrac{1}{H_{11}}\begin{bmatrix}1 & -H_{12} \\ H_{21} & \Delta_H\end{bmatrix}$ |
| **$T$** | $\dfrac{1}{Z_{21}}\begin{bmatrix}Z_{11} & \Delta_Z \\ 1 & Z_{22}\end{bmatrix}$ | $-\dfrac{1}{Y_{21}}\begin{bmatrix}Y_{22} & 1 \\ \Delta_Y & Y_{11}\end{bmatrix}$ | $\begin{bmatrix}A & B \\ C & D\end{bmatrix}$ | $-\dfrac{1}{H_{21}}\begin{bmatrix}\Delta_H & H_{11} \\ H_{22} & 1\end{bmatrix}$ |
| **$H$** | $\dfrac{1}{Z_{22}}\begin{bmatrix}\Delta_Z & Z_{12} \\ -Z_{21} & 1\end{bmatrix}$ | $\dfrac{1}{Y_{11}}\begin{bmatrix}1 & -Y_{12} \\ Y_{21} & \Delta_Y\end{bmatrix}$ | $\dfrac{1}{D}\begin{bmatrix}B & \Delta_T \\ -1 & C\end{bmatrix}$ | $\begin{bmatrix}H_{11} & H_{12} \\ H_{21} & H_{22}\end{bmatrix}$ |

??? note "教材公式推导：四套参数互易条件与 $Z \leftrightarrow T$ 矩阵换算的严格推导"
    1. **由互易定理统一推导互易条件**：对无受控源的线性松弛二端口网络，分别施加以相同测试电流源 $\dot{I}_S$（先接端口 1、端口 2 开路测 $\dot{U}_2 = Z_{21}\dot{I}_S$；再接端口 2、端口 1 开路测 $\dot{U}_1 = Z_{12}\dot{I}_S$）。由第 4 章互易定理（形式二）知两开路响应电压相等 $\dot{U}_2 = \dot{U}_1$，立得 **$Z_{12} = Z_{21}$**。同理改用电压源短路测试得 **$Y_{12} = Y_{21}$**；用混合激励（互易定理形式三：端口 1 加电流源、端口 2 短路测 $-\dot{I}_2 = -H_{21}\dot{I}_1$ 与端口 2 加电压源、端口 1 开路测 $\dot{U}_1 = H_{12}\dot{U}_2$）立得 **$H_{12} = -H_{21}$**。

    2. **$Z \leftrightarrow T$ 参数换算与 $\Delta_T = 1$ 推导**：由 $Z$ 方程第二式 $\dot{U}_2 = Z_{21}\dot{I}_1 + Z_{22}\dot{I}_2$，解出 $\dot{I}_1$ 并改写为以 $(\dot{U}_2, -\dot{I}_2)$ 为自变量：

    $$
    \dot{I}_1 = \frac{1}{Z_{21}}\dot{U}_2 + \frac{Z_{22}}{Z_{21}}(-\dot{I}_2)
    $$

    代入 $Z$ 方程第一式 $\dot{U}_1 = Z_{11}\dot{I}_1 + Z_{12}\dot{I}_2$：

    $$
    \dot{U}_1 = \frac{Z_{11}}{Z_{21}}\dot{U}_2 + \left(\frac{Z_{11}Z_{22}}{Z_{21}} - Z_{12}\right)(-\dot{I}_2) = \frac{Z_{11}}{Z_{21}}\dot{U}_2 + \frac{\Delta_Z}{Z_{21}}(-\dot{I}_2)
    $$

    对照 $T$ 参数方程，立得 $A = \dfrac{Z_{11}}{Z_{21}},\; B = \dfrac{\Delta_Z}{Z_{21}},\; C = \dfrac{1}{Z_{21}},\; D = \dfrac{Z_{22}}{Z_{21}}$。计算行列式 $\Delta_T$：

    $$
    \Delta_T = AD - BC = \frac{Z_{11}Z_{22} - (Z_{11}Z_{22} - Z_{12}Z_{21})}{Z_{21}^2} = \frac{Z_{12}}{Z_{21}}
    $$

    故互易条件 $Z_{12} = Z_{21}$ 与 **$\Delta_T = AD - BC = 1$** 完全等价！

---

## 16.3 二端口网络的特性阻抗

### 16.3.1 输入端阻抗与输出端阻抗

已知 $T$ 参数时：

- 输出端接负载 $Z_{L2}$（$\dot{U}_2 = -Z_{L2}\dot{I}_2$），从输入端看入的阻抗：

$$
Z_{i1} = \frac{\dot{U}_1}{\dot{I}_1} = \frac{AZ_{L2} + B}{CZ_{L2} + D}
$$

- 输入端接负载 $Z_{L1}$（$\dot{U}_1 = -Z_{L1}\dot{I}_1$），从输出端看入的阻抗（注意对互易网络 $\Delta_T=1$）：

$$
Z_{i2} = \frac{\dot{U}_2}{\dot{I}_2} = \frac{DZ_{L1} + B}{CZ_{L1} + A}
$$

### 16.3.2 特性阻抗（影像阻抗）与全匹配

分别取另一端**短路**（$Z_L=0$）与**开路**（$Z_L=\infty$）时的输入/输出阻抗，其几何平均值定义为**特性阻抗**：

$$
Z_{C1} = \sqrt{Z_{i1}(0)\,Z_{i1}(\infty)} = \sqrt{\frac{AB}{CD}}, \qquad Z_{C2} = \sqrt{Z_{i2}(0)\,Z_{i2}(\infty)} = \sqrt{\frac{DB}{AC}}
$$

- **对称二端口网络**（$A=D$）：$Z_{C1} = Z_{C2} = Z_C = \sqrt{\dfrac{B}{C}} = \sqrt{Z_i(0)\,Z_i(\infty)}$，又称**重复阻抗**。
- **三大核心性质**：
  1. 当 $Z_{L2}=Z_{C2}$ 时，必有 $Z_{i1}=Z_{C1}$；
  2. 当 $Z_{L1}=Z_{C1}$ 时，必有 $Z_{i2}=Z_{C2}$；
  3. **全匹配状态**：当 $Z_{L1}=Z_{C1}$ 且 $Z_{L2}=Z_{C2}$ 同时满足时，信号通过该二端口网络传输损耗最小。多个相同对称环节级联后，整个网络的特性阻抗仍等于单个环节的 $Z_C$。

??? note "教材公式推导：影像（特性）阻抗 $Z_{C1}, Z_{C2}$ 与开/短路几何均值证明"
    将 $Z_{L2} = Z_{C2}$ 时 $Z_{i1} = Z_{C1}$ 以及 $Z_{L1} = Z_{C1}$ 时 $Z_{i2} = Z_{C2}$ 联立方程组：

    $$
    \begin{cases}
    Z_{C1} = \dfrac{A Z_{C2} + B}{C Z_{C2} + D} \implies C Z_{C1} Z_{C2} + D Z_{C1} - A Z_{C2} - B = 0 \\[8pt]
    Z_{C2} = \dfrac{D Z_{C1} + B}{C Z_{C1} + A} \implies C Z_{C1} Z_{C2} + A Z_{C2} - D Z_{C1} - B = 0
    \end{cases}
    $$

    将两式相加与相减，直接解出乘积与比值：

    $$
    2 C Z_{C1} Z_{C2} = 2 B \implies Z_{C1} Z_{C2} = \frac{B}{C}, \qquad 2 D Z_{C1} = 2 A Z_{C2} \implies \frac{Z_{C1}}{Z_{C2}} = \frac{A}{D}
    $$

    再将二式相乘与相除开方，立得：

    $$
    Z_{C1} = \sqrt{\frac{AB}{CD}} = \sqrt{\frac{B}{D}\cdot\frac{A}{C}} = \sqrt{Z_{i1}(0)\,Z_{i1}(\infty)}, \qquad Z_{C2} = \sqrt{\frac{DB}{AC}} = \sqrt{\frac{B}{A}\cdot\frac{D}{C}} = \sqrt{Z_{i2}(0)\,Z_{i2}(\infty)}
    $$

---

## 16.4 二端口网络的等效电路

<figure class="ed-figure" markdown="span">
  ![图 16-1 教材原图：线性松弛二端口与 Z 参数 T 形、Y 参数 Π 形等效电路（含非互易与互易）](../../assets/circuits/ch16/ct16-01-twoport-zy-equiv.png)
  <figcaption>图 16-1 教材原图：线性松弛二端口网络符号（上）及由 Z 参数、Y 参数表征的非互易（左）与互易（右）等效电路（《电路分析》第 2 版）</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 16-2 教材原图：由 T 参数和 H 参数表征的非互易与互易二端口等效电路](../../assets/circuits/ch16/ct16-02-twoport-th-equiv.png)
  <figcaption>图 16-2 教材原图：由 T 参数（上）和 H 参数（下）表征的非互易（左）与互易（右）二端口等效电路（《电路分析》第 2 版）</figcaption>
</figure>

通过方程恒等变形，可将任意线性松弛二端口等效为不含受控源的 **$\text{T}$ 形 / $\Pi$ 形电路（互易网络）** 或 **含单个受控源的电路（非互易网络）**：

??? note "教材公式推导：由 $Z$、$Y$ 方程恒等凑项导出 T 形与 $\Pi$ 形等效电路"
    1. **$Z$ 参数 $\to$ T 形等效（图 16-1 中）**：在 $\dot{U}_1 = Z_{11}\dot{I}_1 + Z_{12}\dot{I}_2$ 与 $\dot{U}_2 = Z_{21}\dot{I}_1 + Z_{22}\dot{I}_2$ 中分别凑出公共项 $Z_{12}(\dot{I}_1 + \dot{I}_2)$：

    $$
    \begin{cases}
    \dot{U}_1 = (Z_{11} - Z_{12})\dot{I}_1 + Z_{12}(\dot{I}_1 + \dot{I}_2) \\[4pt]
    \dot{U}_2 = (Z_{22} - Z_{12})\dot{I}_2 + Z_{12}(\dot{I}_1 + \dot{I}_2) + (Z_{21} - Z_{12})\dot{I}_1
    \end{cases}
    $$

    此式与图 16-1（中左）T 形电路加右侧 CCVS $(Z_{21} - Z_{12})\dot{I}_1$ 逐项一一对应；当网络互易（$Z_{21} = Z_{12}$）时受控源消失，化为无源 T 形网络。

    2. **$Y$ 参数 $\to$ $\Pi$ 形等效（图 16-1 下）**：在 $\dot{I}_1 = Y_{11}\dot{U}_1 + Y_{12}\dot{U}_2$ 与 $\dot{I}_2 = Y_{21}\dot{U}_1 + Y_{22}\dot{U}_2$ 中凑出桥接支路电流 $(-Y_{12})(\dot{U}_1 - \dot{U}_2)$：

    $$
    \begin{cases}
    \dot{I}_1 = (Y_{11} + Y_{12})\dot{U}_1 + (-Y_{12})(\dot{U}_1 - \dot{U}_2) \\[4pt]
    \dot{I}_2 = (Y_{22} + Y_{12})\dot{U}_2 + (-Y_{12})(\dot{U}_2 - \dot{U}_1) + (Y_{21} - Y_{12})\dot{U}_1
    \end{cases}
    $$

    对应图 16-1（下左）$\Pi$ 形电路并联 VCCS $(Y_{21} - Y_{12})\dot{U}_1$；互易（$Y_{21} = Y_{12}$）时退化为无源 $\Pi$ 形网络。$T$、$H$ 参数等效电路（图 16-2）直接将表 16-1 的 $Z(T)$、$Z(H)$ 代入上述 T 形公式即得。

| 参数形式 | 互易网络（无受控源）等效拓扑 | 非互易网络附加受控源 |
| :---: | :--- | :--- |
| **$Z$ 参数** | **$\text{T}$ 形等效**：左串联 $Z_{11}-Z_{12}$、右串联 $Z_{22}-Z_{12}$、中并联 $Z_{12}$ | 右侧支路串联 CCVS：$(Z_{21}-Z_{12})\dot{I}_1$ |
| **$Y$ 参数** | **$\Pi$ 形等效**：左并联 $Y_{11}+Y_{12}$、右并联 $Y_{22}+Y_{12}$、中串联 $-Y_{12}$ | 右侧端口并联 VCCS：$(Y_{21}-Y_{12})\dot{U}_1$ |
| **$T$ 参数** | **$\text{T}$ 形等效**：左串联 $\dfrac{A-1}{C}$、右串联 $\dfrac{D-1}{C}$、中并联 $\dfrac{1}{C}$ | 非互易时令 $\Delta_T\neq 1$，中并联 $\dfrac{\Delta_T}{C}$ 并在右侧附加 CCVS $\dfrac{1-\Delta_T}{C}\dot{I}_1$ |
| **$H$ 参数** | **双口直译模型**（或转 $\text{T}$ 形）：输入侧 $H_{11}$ 串联 VCVS $H_{12}\dot{U}_2$，输出侧 $H_{22}$ 并联 CCCS $H_{21}\dot{I}_1$ | 天然适用于有源器件（如晶体管），互易时 $H_{12}=-H_{21}$ 可进一步化为 $\text{T}$ 形 |

!!! note "关于等效电路出现负元件"
    对于含受控源的非互易网络，若直接按互易公式展开可能出现负阻/负导纳；此时应分离出受控源项，保留互易无源部分再外接对应受控源（如教材例 16-15）。

---

## 16.5 二端口网络的联接

<figure class="ed-figure" markdown="span">
  ![图 16-3 教材原图：二端口网络的级联、并联与串联联接](../../assets/circuits/ch16/ct16-03-twoport-interconnect.png)
  <figcaption>图 16-3 教材原图：二端口网络的级联（左）、并联（中）与串联（右）（《电路分析》第 2 版）</figcaption>
</figure>

复杂网络常可拆解为若干简单子二端口的组合，不同联接对应最顺手的参数矩阵运算：

| 联接方式 | 首选参数 | 总参数矩阵规则 | 必须满足的前提 |
| :---: | :---: | :---: | :--- |
| **级联（Cascade）** | **$T$ 参数** | $\mathbf{T} = \mathbf{T}_1 \mathbf{T}_2 \cdots \mathbf{T}_n$（**不可交换顺序！**） | 相邻端口直接首尾相连，自然满足端口条件 |
| **并联（Parallel）** | **$Y$ 参数** | $\mathbf{Y} = \mathbf{Y}_1 + \mathbf{Y}_2 + \cdots + \mathbf{Y}_n$ | 联接后各子网络**仍保持各自端口条件**（布鲁恩检验） |
| **串联（Series）** | **$Z$ 参数** | $\mathbf{Z} = \mathbf{Z}_1 + \mathbf{Z}_2 + \cdots + \mathbf{Z}_n$ | 联接后各子网络**仍保持各自端口条件**（布鲁恩检验） |

??? note "教材公式推导：级联 $\mathbf{T}_a\mathbf{T}_b$、并联 $\mathbf{Y}_a+\mathbf{Y}_b$ 与串联 $\mathbf{Z}_a+\mathbf{Z}_b$ 矩阵证明"
    1. **级联（图 16-3 左）**：相邻接口满足 $\dot{U}_{a2} = \dot{U}_{b1}$ 且 $-\dot{I}_{a2} = \dot{I}_{b1}$，故：

    $$
    \begin{bmatrix}\dot{U}_1 \\ \dot{I}_1\end{bmatrix}
    = \mathbf{T}_a \begin{bmatrix}\dot{U}_{a2} \\ -\dot{I}_{a2}\end{bmatrix}
    = \mathbf{T}_a \begin{bmatrix}\dot{U}_{b1} \\ \dot{I}_{b1}\end{bmatrix}
    = \mathbf{T}_a \mathbf{T}_b \begin{bmatrix}\dot{U}_2 \\ -\dot{I}_2\end{bmatrix} \implies \mathbf{T} = \mathbf{T}_a \mathbf{T}_b
    $$

    2. **并联（图 16-3 中）**：满足端口条件时 $\dot{U}_{a1} = \dot{U}_{b1} = \dot{U}_1$、$\dot{U}_{a2} = \dot{U}_{b2} = \dot{U}_2$，而 $\dot{I}_1 = \dot{I}_{a1} + \dot{I}_{b1}$、$\dot{I}_2 = \dot{I}_{a2} + \dot{I}_{b2}$，故：

    $$
    \begin{bmatrix}\dot{I}_1 \\ \dot{I}_2\end{bmatrix}
    = \begin{bmatrix}\dot{I}_{a1} \\ \dot{I}_{a2}\end{bmatrix} + \begin{bmatrix}\dot{I}_{b1} \\ \dot{I}_{b2}\end{bmatrix}
    = (\mathbf{Y}_a + \mathbf{Y}_b)\begin{bmatrix}\dot{U}_1 \\ \dot{U}_2\end{bmatrix} \implies \mathbf{Y} = \mathbf{Y}_a + \mathbf{Y}_b
    $$

    3. **串联（图 16-3 右）**：满足端口条件时 $\dot{I}_{a1} = \dot{I}_{b1} = \dot{I}_1$、$\dot{I}_{a2} = \dot{I}_{b2} = \dot{I}_2$，而 $\dot{U}_1 = \dot{U}_{a1} + \dot{U}_{b1}$、$\dot{U}_2 = \dot{U}_{a2} + \dot{U}_{b2}$，同理立得 $\mathbf{Z} = \mathbf{Z}_a + \mathbf{Z}_b$。

!!! warning "联接有效性检验（极易忽略）"
    - 两个**共地**（底端直通）的三端网络**并联**时，端口条件通常自动保持；但若将其**串联**，底端导线会把下方子网络的串联支路短接，**破坏端口条件**，此时 $\mathbf{Z} \neq \mathbf{Z}_a + \mathbf{Z}_b$（除非接入 $1:1$ 理想隔离变压器）。
    - **检验口诀**（布鲁恩实验）：先只连接一个端口（如输入端并联/串联），检查另一侧待连接的两对端子间开路电压（并联检验）或短路电流环路电压（串联检验）是否恒为零；若恒为零则端口条件不被破坏。

---

## 16.6 二端口网络的网络函数

在零状态下转向 $s$ 域，可将二端口视为信号传输通道。

### 16.6.1 无端接二端口网络的 4 类转移函数

激励源无内阻、输出端开路（$\dot{I}_2=0$）或短路（$\dot{U}_2=0$）时：

| 转移函数 | 测试边界 | 用 $Z$ 表示 | 用 $Y$ 表示 | 用 $T$ 表示 | 用 $H$ 表示 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **电压转移函数** $\dfrac{U_2(s)}{U_1(s)}$ | $I_2=0$（开路） | $\dfrac{Z_{21}}{Z_{11}}$ | $-\dfrac{Y_{21}}{Y_{22}}$ | $\dfrac{1}{A}$ | $-\dfrac{H_{21}}{\Delta_H}$ |
| **电流转移函数** $\dfrac{I_2(s)}{I_1(s)}$ | $U_2=0$（短路） | $-\dfrac{Z_{21}}{Z_{22}}$ | $\dfrac{Y_{21}}{Y_{11}}$ | $-\dfrac{1}{D}$ | $H_{21}$ |
| **转移阻抗** $\dfrac{U_2(s)}{I_1(s)}$ | $I_2=0$（开路） | $Z_{21}$ | $-\dfrac{Y_{21}}{\Delta_Y}$ | $\dfrac{1}{C}$ | $-\dfrac{H_{21}}{H_{22}}$ |
| **转移导纳** $\dfrac{I_2(s)}{U_1(s)}$ | $U_2=0$（短路） | $-\dfrac{Z_{21}}{\Delta_Z}$ | $Y_{21}$ | $-\dfrac{1}{B}$ | $\dfrac{H_{21}}{H_{11}}$ |

### 16.6.2 有端接二端口网络的转移函数

<figure class="ed-figure" markdown="span">
  ![图 16-4 教材原图：单端接与双端接二端口网络模型](../../assets/circuits/ch16/ct16-04-twoport-terminated.png)
  <figcaption>图 16-4 教材原图：单端接（左）与双端接（右）二端口网络结构（《电路分析》第 2 版）</figcaption>
</figure>

1. **单端接**（仅输出端接负载 $Z_L = 1/Y_L$，即 $U_2 = -Z_L I_2$）：

$$
\frac{U_2}{U_1} = -\frac{Y_{21}}{Y_{22} + Y_L}, \qquad \frac{I_2}{I_1} = \frac{Y_{21}}{Y_{11} + Z_L\Delta_Y}, \qquad \frac{U_2}{I_1} = -\frac{Z_L Y_{21}}{Y_{11} + Z_L\Delta_Y}, \qquad \frac{I_2}{U_1} = \frac{Y_{21}}{1 + Z_L Y_{22}}
$$

2. **双端接**（输入端接含内阻 $Z_S = 1/Y_S$ 的电源 $U_S$，输出端接负载 $Z_L = 1/Y_L$）：
   记公共分母 $D(s) = (Y_{11}+Y_S)(Y_{22}+Y_L) - Y_{12}Y_{21}$，则：

$$
\frac{U_2(s)}{U_S(s)} = -\frac{Y_{21} Y_S}{D(s)}, \qquad \frac{I_2(s)}{I_S(s)} = \frac{Y_{21} Y_L}{D(s)}, \qquad \frac{U_2(s)}{I_S(s)} = -\frac{Y_{21}}{D(s)}, \qquad \frac{I_2(s)}{U_S(s)} = \frac{Y_{21} Y_S Y_L}{D(s)}
$$

??? note "教材公式推导：双端接二端口转移电压比 $U_2(s)/U_S(s)$ 的 $Y$ 参数消元证明"
    对图 16-4（右）将输入源等效为诺顿电流源 $I_S = Y_S U_S$ 并联导纳 $Y_S$，由两端外部约束 $I_1 = Y_S U_S - Y_S U_1$ 与 $I_2 = -Y_L U_2$ 代入二端口 $Y$ 参数方程：

    $$
    \begin{cases}
    (Y_{11} + Y_S)U_1 + Y_{12}U_2 = Y_S U_S \\[4pt]
    Y_{21}U_1 + (Y_{22} + Y_L)U_2 = 0
    \end{cases}
    $$

    用克拉默法则直接解出 $U_2$（系数行列式即为 $D(s) = (Y_{11}+Y_S)(Y_{22}+Y_L) - Y_{12}Y_{21}$）：

    $$
    U_2(s) = \frac{\begin{vmatrix}Y_{11}+Y_S & Y_S U_S \\ Y_{21} & 0\end{vmatrix}}{D(s)} = -\frac{Y_{21} Y_S}{D(s)} U_S(s) \implies \frac{U_2(s)}{U_S(s)} = -\frac{Y_{21} Y_S}{(Y_{11}+Y_S)(Y_{22}+Y_L) - Y_{12}Y_{21}}
    $$

    再令 $Y_S \to \infty$（理想电压源无内阻），分子分母同除以 $Y_S$ 即退化为单端接结果 $\dfrac{U_2}{U_1} = -\dfrac{Y_{21}}{Y_{22} + Y_L}$；再令 $Y_L \to 0$（输出开路），即退化为无端接公式 $-\dfrac{Y_{21}}{Y_{22}}$。

---

## 典型解题思路与分析步骤

1. **求二端口参数的三种首选路径**：
   - **定义法（开路/短路激励）**：结构简单时直接令 $\dot{I}_2=0$ 或 $\dot{U}_2=0$ 求比值。
   - **方程整理法**：$\text{T}$ 形/多回路结构优先列回路电流方程 $\Rightarrow$ 直接读出 $Z$ 参数；$\Pi$ 形/多节点结构优先列节点电压方程 $\Rightarrow$ 直接读出 $Y$ 参数。
   - **模块化拆解联接法**：梯形滤波网络（如三节 RC 移相器、LC 梯形滤波器）拆为串联阻抗 $\begin{bmatrix}1 & Z \\ 0 & 1\end{bmatrix}$ 与并联导纳 $\begin{bmatrix}1 & 0 \\ Y & 1\end{bmatrix}$ 的**级联**，做矩阵连乘即可秒出 $T$ 参数；双 T / 桥 T 网络常拆成两个子网络**并联**（$Y$ 相加）。
2. **端口外接电源与负载的电路求解**：
   - 将二端口参数方程与外部约束方程（如 $\dot{U}_1 = \dot{U}_S - Z_S\dot{I}_1$、$\dot{U}_2 = -Z_L\dot{I}_2$）直接联立求解；或利用 $Z_{i1}$、戴维南等效（结合特性阻抗性质）快速化简。

!!! warning "高频易错点"
    1. **$\dot{I}_2$ 方向符号陷阱**：$Z/Y/H$ 参数中 $\dot{I}_2$ 默认**流入**端口 2；而 $T$ 参数矩阵右乘列向量是 $\begin{bmatrix}\dot{U}_2 & -\dot{I}_2\end{bmatrix}^{\mathsf{T}}$（对应流出端口 2 的负载电流）。题目若把 $\dot{I}_2$ 画成流出方向，代入方程时必须反向。
    2. **矩阵级联顺序不可颠倒**：网络 $a$ 在左、网络 $b$ 在右级联时，$\mathbf{T}=\mathbf{T}_a \mathbf{T}_b \neq \mathbf{T}_b \mathbf{T}_a$。
    3. **忽略联接端口条件**：盲目对共地网络直接套用 $\mathbf{Z}=\mathbf{Z}_a+\mathbf{Z}_b$ 串联相加会导致错误，务必先检查是否短接子网络支路。
    4. **对称前提隐含互易**：互易网络只有 3 个独立参数（$Z_{12}=Z_{21}$）；对称网络必互易且只有 2 个独立参数（另加 $Z_{11}=Z_{22}$ 或 $A=D$）。

---

## 本章核心公式速查

| 主题 | 核心表达式 |
| :--- | :--- |
| 互易条件 | $Z_{12}=Z_{21}$；$Y_{12}=Y_{21}$；$AD-BC=1$；$H_{12}=-H_{21}$ |
| 对称条件（含互易） | $Z_{11}=Z_{22}$；$Y_{11}=Y_{22}$；$A=D$；$\Delta_H=1$ |
| 典型基本单元 $T$ 阵 | 串联阻抗：$\begin{bmatrix}1 & Z \\ 0 & 1\end{bmatrix}$；并联导纳：$\begin{bmatrix}1 & 0 \\ Y & 1\end{bmatrix}$；理想变压器：$\begin{bmatrix}n & 0 \\ 0 & 1/n\end{bmatrix}$ |
| 输入/输出阻抗 | $Z_{i1}=\dfrac{AZ_{L2}+B}{CZ_{L2}+D}$，$\quad Z_{i2}=\dfrac{DZ_{L1}+B}{CZ_{L1}+A}$ |
| 特性阻抗与重复阻抗 | $Z_{C1}=\sqrt{\dfrac{AB}{CD}}$，$\quad Z_{C2}=\sqrt{\dfrac{DB}{AC}}$；对称时 $Z_C=\sqrt{\dfrac{B}{C}}=\sqrt{Z_i(0)Z_i(\infty)}$ |
| 三种联接法则 | 级联 $\mathbf{T}=\mathbf{T}_1\mathbf{T}_2$；并联 $\mathbf{Y}=\mathbf{Y}_1+\mathbf{Y}_2$；串联 $\mathbf{Z}=\mathbf{Z}_1+\mathbf{Z}_2$（需保端口条件） |
| 无端接开路电压比 | $\dfrac{U_2}{U_1}=\dfrac{Z_{21}}{Z_{11}}=-\dfrac{Y_{21}}{Y_{22}}=\dfrac{1}{A}$ |
