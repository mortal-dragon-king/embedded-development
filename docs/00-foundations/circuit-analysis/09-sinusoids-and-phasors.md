# 第 9 章 正弦量与相量

!!! abstract "本章定位与核心脉络"
    本章是全书从**时域微积分分析**迈向**频域（相量域）代数分析**的桥梁。线性时不变（LTI）动态电路在单一频率正弦激励下的稳态响应，仍是同频率的正弦量（**频率不变性**）。直接求解时域微积分方程和进行三角函数和差化积极为繁琐，本章通过**相量变换**将正弦量映射为复平面上的静态相量，把微分算子 $\frac{\mathrm{d}}{\mathrm{d}t}$ 转化为 $\mathrm{j}\omega$、积分算子转化为 $\frac{1}{\mathrm{j}\omega}$，从而建立 KCL、KVL 及 $R$、$L$、$C$ 元件的**相量模型**，为第 10 章系统分析正弦稳态电路奠定数学与模型基础。

---

## 9.1 正弦交流电的基本概念

### 9.1.1 正弦交流电与周期、频率、角频率

大小和方向随时间按正弦（或余弦）规律周期性变化的电压或电流统称为**正弦量**（AC，符号 `~`）。正弦交流电不仅是现代电力系统的标准波形，也是傅里叶分析中构成一般非正弦周期信号的基本单元。

- **周期 $T$（$\mathrm{s}$）**：正弦量完成一次完整周期变化所需的时间。
- **频率 $f$（$\mathrm{Hz}$）**：每秒内变化的周期数，与周期互为倒数。我国工频标准为 $50\,\mathrm{Hz}$（美国 $60\,\mathrm{Hz}$）。
- **角频率 $\omega$（$\mathrm{rad/s}$）**：单位时间内相角的变化量，反映正弦量变化的快慢。

$$
f = \frac{1}{T}, \qquad \omega = \frac{2\pi}{T} = 2\pi f
$$

### 9.1.2 瞬时表达式与正弦量三要素

本教材统一采用 **$\cos$ 标准形式**描述正弦电压和正弦电流的瞬时值：

$$
u(t) = U_{\mathrm{m}}\cos(\omega t + \varphi_u), \qquad i(t) = I_{\mathrm{m}}\cos(\omega t + \varphi_i)
$$

符号规范（切勿混用）：**小写字母**（$u, i$）表示瞬时值，**大写字母加下标 $\mathrm{m}$**（$U_{\mathrm{m}}, I_{\mathrm{m}}$）表示幅值（最大值），**大写字母**（$U, I$）表示有效值。

正弦量由以下**三要素**唯一确定：

| 三要素 | 符号与单位 | 物理意义 | 说明 |
| :--- | :--- | :--- | :--- |
| **幅值（最大值）** | $U_{\mathrm{m}}\,(\mathrm{V})$、$I_{\mathrm{m}}\,(\mathrm{A})$ | 正弦量瞬时值的变化范围 $\pm U_{\mathrm{m}}$、$\pm I_{\mathrm{m}}$ | 常改用有效值 $U=U_{\mathrm{m}}/\sqrt{2}$ 表征 |
| **角频率** | $\omega\,(\mathrm{rad/s})$ | 决定正弦量随时间变化的快慢 | 同频稳态电路中所有正弦量共享同一 $\omega$ |
| **初相位** | $\varphi_u, \varphi_i\,(\mathrm{rad}$ 或 $^\circ)$ | $t=0$ 时刻的相位，决定波形初始状态 | 取决于计时起点的选取；相位为 $\omega t+\varphi$ |

### 9.1.3 同频率正弦量的相位差及超前与滞后

两个**同频率**正弦量 $u_1(t)=U_{\mathrm{m}1}\cos(\omega t+\varphi_1)$ 与 $u_2(t)=U_{\mathrm{m}2}\cos(\omega t+\varphi_2)$ 的**相位差**定义为相位之差（等于初相位之差）：

$$
\varphi = (\omega t + \varphi_1) - (\omega t + \varphi_2) = \varphi_1 - \varphi_2
$$

- **比较前提**：① 必须为**同频率**正弦量（不同频率无法定义固定相位差）；② 必须化为**同一种三角函数**（统一为 $\cos$ 或统一为 $\sin$）且幅值前系数为正。
- **与计时起点无关**：改变计时零点时 $\varphi_1$ 与 $\varphi_2$ 同时平移相同角度，差值 $\varphi$ 保持不变。
- **主值约定**：为消除超前与滞后的二义性，统一在主值范围 $|\varphi| \le \pi$（即 $-180^\circ \le \varphi \le 180^\circ$）内判定超前与滞后。

| 相位差 $\varphi = \varphi_1 - \varphi_2$（主值范围） | 相位关系 | 物理/波形含义 |
| :--- | :--- | :--- |
| $0 < \varphi < \pi$ | $u_1$ **超前** $u_2$ 角度 $\varphi$ | $u_1$ 比 $u_2$ 先到达峰值（波形偏左） |
| $-\pi < \varphi < 0$ | $u_1$ **滞后** $u_2$ 角度 $\lvert\varphi\rvert$ | $u_1$ 比 $u_2$ 后到达峰值（波形偏右） |
| $\varphi = 0$ | **同相** | 两者同时达正峰值、同时过零 |
| $\varphi = \pm\frac{\pi}{2}\,(\pm 90^\circ)$ | **正交** | 一者达峰值时另一者恰好过零 |
| $\varphi = \pm\pi\,(\pm 180^\circ)$ | **反相** | 任一时刻两者极性完全相反 |

### 9.1.4 正弦量的有效值

为从整体上衡量交变电流/电压的大小，按**热效应等效**原则定义**有效值（均方根值，RMS）**：若周期电流 $i(t)$ 在一个周期 $T$ 内流过电阻 $R$ 产生的热量 $Q_1 = \int_0^T R i^2(t)\,\mathrm{d}t$ 与恒定直流 $I$ 在相同时间内流过同一电阻产生的热量 $Q_2 = R I^2 T$ 相等，则称 $I$ 为 $i(t)$ 的有效值：

$$
I = \sqrt{\frac{1}{T}\int_0^T i^2(t)\,\mathrm{d}t}, \qquad U = \sqrt{\frac{1}{T}\int_0^T u^2(t)\,\mathrm{d}t}
$$

对正弦量 $u(t)=U_{\mathrm{m}}\cos(\omega t+\varphi_u)$ 代入积分，可得正弦量有效值与幅值的固定关系：

$$
U = \frac{U_{\mathrm{m}}}{\sqrt{2}} \approx 0.707\,U_{\mathrm{m}}, \qquad I = \frac{I_{\mathrm{m}}}{\sqrt{2}} \approx 0.707\,I_{\mathrm{m}}
$$

??? note "教材公式推导：正弦量有效值 $I = I_{\mathrm{m}}/\sqrt{2}$ 的热效应严格积分证明"
    将 $i(t) = I_{\mathrm{m}}\cos(\omega t + \varphi_i)$ 代入均方根定义式，并利用余弦降幂（倍角）公式 $\cos^2\alpha = \dfrac{1 + \cos 2\alpha}{2}$：

    $$
    I^2 = \frac{1}{T}\int_0^T I_{\mathrm{m}}^2 \cos^2(\omega t + \varphi_i)\,\mathrm{d}t
    = \frac{I_{\mathrm{m}}^2}{2T}\int_0^T \bigl[1 + \cos(2\omega t + 2\varphi_i)\bigr]\,\mathrm{d}t
    $$

    由于 $2\omega T = 4\pi$，$\cos(2\omega t + 2\varphi_i)$ 在 $[0, T]$ 内恰好经历两个完整周期，其定积分为零：

    $$
    \int_0^T \cos(2\omega t + 2\varphi_i)\,\mathrm{d}t
    = \left.\frac{\sin(2\omega t + 2\varphi_i)}{2\omega}\right|_0^T
    = \frac{\sin(4\pi + 2\varphi_i) - \sin 2\varphi_i}{2\omega} = 0
    $$

    因此仅剩常数项积分：

    $$
    I^2 = \frac{I_{\mathrm{m}}^2}{2T}\cdot T = \frac{I_{\mathrm{m}}^2}{2} \implies I = \frac{I_{\mathrm{m}}}{\sqrt{2}}
    $$

    由此可见，正弦量的有效值**仅取决于幅值 $I_{\mathrm{m}}$，与角频率 $\omega$ 和初相 $\varphi_i$ 无关**。

由此，正弦量的瞬时表达式常写作**有效值形式**：

$$
u(t) = \sqrt{2}U\cos(\omega t + \varphi_u), \qquad i(t) = \sqrt{2}I\cos(\omega t + \varphi_i)
$$

工程中，市电 $220\,\mathrm{V}$、电气设备铭牌额定值、交流电压表/电流表及万用表交流挡读数，**除特别声明外均为有效值**。

### 9.1.5 正弦量的叠加问题

应用 KCL/KVL 时需对多个同频率正弦量求和。三角函数和差化积在项数多时极易出错；若将正弦量视为以角速度 $\omega$ 逆时针旋转的矢量，虽可用平行四边形法则定性理解“同频正弦量叠加后频率不变”，但直接作图难以定量求解。借助复数工具即可把旋转矢量叠加转化为代数运算。

---

## 9.2 正弦量的相量表示

### 9.2.1 复数的表示与运算

复数 $A = a + \mathrm{j}b$（$\mathrm{j}=\sqrt{-1}$）可在复平面上用矢量表示，共有四种等价表达形式：

| 形式 | 表达式 | 参数换算关系 | 适用运算 |
| :--- | :--- | :--- | :--- |
| **代数式** | $A = a + \mathrm{j}b$ | $a = \lvert A\rvert\cos\varphi,\; b = \lvert A\rvert\sin\varphi$ | **加、减运算**（实虚部分别运算） |
| **三角式** | $A = \lvert A\rvert(\cos\varphi + \mathrm{j}\sin\varphi)$ | 欧拉公式 $\mathrm{e}^{\mathrm{j}\varphi}=\cos\varphi+\mathrm{j}\sin\varphi$ | 代数式与指数式的桥梁 |
| **指数式** | $A = \lvert A\rvert\mathrm{e}^{\mathrm{j}\varphi}$ | $\lvert A\rvert = \sqrt{a^2+b^2},\; \varphi = \arctan\!\left(\frac{b}{a}\right)$ | **乘、除、乘方、微积分推导** |
| **极坐标式** | $A = \lvert A\rvert\angle\varphi$ | 工程简写，等价于指数式 | **乘、除运算**（模相乘除，角相加减） |

- **复数基本运算法则**：
  - 加减：$A_1 \pm A_2 = (a_1 \pm a_2) + \mathrm{j}(b_1 \pm b_2)$
  - 乘法：$A_1 A_2 = |A_1||A_2|\angle(\varphi_1+\varphi_2)$
  - 除法：$\dfrac{A_1}{A_2} = \dfrac{|A_1|}{|A_2|}\angle(\varphi_1-\varphi_2)$
- **旋转因子**：复数 $\mathrm{e}^{\mathrm{j}\varphi} = 1\angle\varphi$ 是模为 $1$ 的旋转因子，任意复数乘以 $\mathrm{e}^{\mathrm{j}\varphi}$ 等价于在复平面上**逆时针旋转角度 $\varphi$**。特例：
  - $+\mathrm{j} = \mathrm{e}^{\mathrm{j}90^\circ}$（逆时针转 $90^\circ$，超前 $90^\circ$）
  - $-\mathrm{j} = \mathrm{e}^{-\mathrm{j}90^\circ} = \frac{1}{\mathrm{j}}$（顺时针转 $90^\circ$，滞后 $90^\circ$）
  - $-1 = \mathrm{e}^{\pm\mathrm{j}180^\circ}$（旋转 $180^\circ$，反相）

### 9.2.2 复数与相量

由欧拉公式，将复数 $U_{\mathrm{m}}\mathrm{e}^{\mathrm{j}\varphi_u}$ 乘以公共旋转因子 $\mathrm{e}^{\mathrm{j}\omega t}$，得旋转复矢量：

$$
U_{\mathrm{m}}\mathrm{e}^{\mathrm{j}\varphi_u}\mathrm{e}^{\mathrm{j}\omega t} = U_{\mathrm{m}}\mathrm{e}^{\mathrm{j}(\omega t+\varphi_u)} = U_{\mathrm{m}}\cos(\omega t+\varphi_u) + \mathrm{j}U_{\mathrm{m}}\sin(\omega t+\varphi_u)
$$

其实部恰好就是原正弦量 $u(t)$：

$$
u(t) = \mathrm{Re}\!\left[U_{\mathrm{m}}\mathrm{e}^{\mathrm{j}\varphi_u}\mathrm{e}^{\mathrm{j}\omega t}\right] = \mathrm{Re}\!\left[\sqrt{2}U\mathrm{e}^{\mathrm{j}\varphi_u}\mathrm{e}^{\mathrm{j}\omega t}\right]
$$

在同频正弦电路的线性运算中，公共旋转因子 $\mathrm{e}^{\mathrm{j}\omega t}$ 始终不变、不参与系数运算，真正携带有效信息的是静态复数 $U\mathrm{e}^{\mathrm{j}\varphi_u}$（或 $U_{\mathrm{m}}\mathrm{e}^{\mathrm{j}\varphi_u}$）。将其定义为**相量**，在字母上方加点“$\cdot$”与普通复数区分：

- **有效值相量**（工程与电路计算最常用）：

$$
\dot{U} = U\mathrm{e}^{\mathrm{j}\varphi_u} = U\angle\varphi_u, \qquad \dot{I} = I\mathrm{e}^{\mathrm{j}\varphi_i} = I\angle\varphi_i
$$

- **幅值相量**：

$$
\dot{U}_{\mathrm{m}} = U_{\mathrm{m}}\mathrm{e}^{\mathrm{j}\varphi_u} = U_{\mathrm{m}}\angle\varphi_u = \sqrt{2}\dot{U}, \qquad \dot{I}_{\mathrm{m}} = I_{\mathrm{m}}\mathrm{e}^{\mathrm{j}\varphi_i} = I_{\mathrm{m}}\angle\varphi_i = \sqrt{2}\dot{I}
$$

**核心辨析**：相量与正弦量是**一一对应的变换关系**，二者**绝不相等**（即 $u(t) \leftrightarrow \dot{U}$，切忌写成 $u(t) = \dot{U}$）；已知 $\dot{U}$ 还原瞬时值时必须补充 $\sqrt{2}$ 与 $\cos(\omega t + \cdot)$，即 $u(t) = \mathrm{Re}[\sqrt{2}\dot{U}\mathrm{e}^{\mathrm{j}\omega t}]$。

<figure class="ed-figure" markdown="span">
  ![图 9-1 教材原图：正弦量旋转矢量与时域波形对应关系及相量图](../../assets/circuits/ch09/ct09-01-phasor-wave-rotate.png)
  <figcaption>图 9-1 教材原图：正弦量旋转矢量与时域波形对应关系及相量图（《电路分析》第 2 版）</figcaption>
</figure>

### 9.2.3 相量的基本运算与相量图

由于 $\mathrm{Re}[\cdot]$ 算子与线性组合、微积分均可交换，正弦量的时域运算直接映射为相量域代数运算：

| 时域运算 | 相量域对应关系 | 物理/几何意义 |
| :--- | :--- | :--- |
| **线性叠加**：$u_1(t) \pm u_2(t)$ | $\dot{U}_1 \pm \dot{U}_2$ | 同频正弦量叠加 $\leftrightarrow$ 复数代数加减 / 平行四边形法则 |
| **微分运算**：$\dfrac{\mathrm{d}u(t)}{\mathrm{d}t}$ | $\mathrm{j}\omega\dot{U}$ | 微分 $\leftrightarrow$ 乘以 $\mathrm{j}\omega$（模放大 $\omega$ 倍，相位超前 $90^\circ$） |
| **积分运算**：$\displaystyle\int i(t)\,\mathrm{d}t$ | $\dfrac{1}{\mathrm{j}\omega}\dot{I} = -\mathrm{j}\dfrac{1}{\omega}\dot{I}$ | 积分 $\leftrightarrow$ 除以 $\mathrm{j}\omega$（模缩小 $\omega$ 倍，相位滞后 $90^\circ$） |

??? note "教材公式推导：相量微分与积分性质的严格推导"
    设正弦量 $u(t) = \sqrt{2}U\cos(\omega t + \varphi_u) = \mathrm{Re}\!\left[\sqrt{2}\dot{U}\mathrm{e}^{\mathrm{j}\omega t}\right]$，其中 $\dot{U} = U\mathrm{e}^{\mathrm{j}\varphi_u}$ 为与时间 $t$ 无关的常复数。

    1. **微分性质**：对 $u(t)$ 关于时间 $t$ 求导，利用实部运算与求导运算的可交换性：

    $$
    \frac{\mathrm{d}u(t)}{\mathrm{d}t}
    = \frac{\mathrm{d}}{\mathrm{d}t}\mathrm{Re}\!\left[\sqrt{2}\dot{U}\mathrm{e}^{\mathrm{j}\omega t}\right]
    = \mathrm{Re}\!\left[\sqrt{2}\dot{U}\frac{\mathrm{d}(\mathrm{e}^{\mathrm{j}\omega t})}{\mathrm{d}t}\right]
    = \mathrm{Re}\!\left[\sqrt{2}\bigl(\mathrm{j}\omega\dot{U}\bigr)\mathrm{e}^{\mathrm{j}\omega t}\right]
    $$

    对照相量定义，立得 $\dfrac{\mathrm{d}u(t)}{\mathrm{d}t} \longleftrightarrow \mathrm{j}\omega\dot{U} = \omega U\angle(\varphi_u + 90^\circ)$。

    2. **积分性质**：对正弦稳态量求不含直流常数的不定积分：

    $$
    \int i(t)\,\mathrm{d}t
    = \int \mathrm{Re}\!\left[\sqrt{2}\dot{I}\mathrm{e}^{\mathrm{j}\omega t}\right]\mathrm{d}t
    = \mathrm{Re}\!\left[\sqrt{2}\dot{I}\int \mathrm{e}^{\mathrm{j}\omega t}\,\mathrm{d}t\right]
    = \mathrm{Re}\!\left[\sqrt{2}\left(\frac{\dot{I}}{\mathrm{j}\omega}\right)\mathrm{e}^{\mathrm{j}\omega t}\right]
    $$

    故 $\displaystyle\int i(t)\,\mathrm{d}t \longleftrightarrow \dfrac{\dot{I}}{\mathrm{j}\omega} = -\mathrm{j}\dfrac{\dot{I}}{\omega} = \dfrac{I}{\omega}\angle(\varphi_i - 90^\circ)$。正因如此，线性常系数微积分方程在相量域内彻底代数化。

**相量图**：将同一电路中**同频率**的各电压、电流相量绘制在同一复平面上所形成的有向线段图。由于所有旋转矢量均以同一角速度 $\omega$ 旋转，彼此间相对静止，因此可在 $t=0$（或任选某参考相量置为 $0^\circ$）定格绘出。绘制相量图时，须先定好**参考相量**，再依据各相量的模长与相位超前/滞后关系（逆时针为超前，顺时针为滞后）按几何关系作图。

### 9.2.4 相量法（符号法）

**相量法**的完整闭环流程为：**时域正弦电路（微积分方程） $\xrightarrow{\text{相量变换}}$ 相量模型（复代数方程） $\xrightarrow{\text{复数求解}}$ 响应相量 $\xrightarrow{\text{反变换}}$ 时域稳态响应**。

---

## 9.3 电路元件与定律的相量模型

### 9.3.1 基尔霍夫定律的相量形式

由同频正弦量的叠加性质，对任意节点和任意闭合回路，时域 KCL/KVL 直接转化为相量形式：

$$
\text{KCL: } \sum_{k} \dot{I}_k = 0, \qquad \text{KVL: } \sum_{l} \dot{U}_l = 0
$$

> 注意：相量和为零意味着各电流（或电压）相量构成闭合多边形，但它们的**有效值代数和一般不为零**（即 $\sum I_k \ne 0$、$\sum U_l \ne 0$）。

### 9.3.2 $R$、$L$、$C$ 元件的相量模型与 VCR

<figure class="ed-figure" markdown="span">
  ![图 9-2 教材原图：R、C、L 元件的相量模型与关联参考方向相量图](../../assets/circuits/ch09/ct09-02-rlc-phasor-models.png)
  <figcaption>图 9-2 教材原图：电阻、电容、电感元件的相量模型及对应相量图（《电路分析》第 2 版）</figcaption>
</figure>

在**电压、电流取关联参考方向**的前提下，结合微分/积分的相量性质，导出三种线性时不变基本元件的相量模型（统称**相量形式的欧姆定律**）：

??? note "教材公式推导：由时域 VCR 导出 $R$、$L$、$C$ 相量模型与 $90^\circ$ 相位差"
    设电压与电流均取**关联参考方向**，并设 $i_L(t) = \sqrt{2}I_L\cos(\omega t + \varphi_i) \leftrightarrow \dot{I}_L = I_L\angle\varphi_i$、$u_C(t) = \sqrt{2}U_C\cos(\omega t + \varphi_u) \leftrightarrow \dot{U}_C = U_C\angle\varphi_u$：

    1. **电阻元件**：$u_R(t) = R i_R(t) = \sqrt{2}R I_R\cos(\omega t + \varphi_i)$，两边取相量得 $\dot{U}_R = R\dot{I}_R$，故 $U_R = R I_R$、$\varphi_u = \varphi_i$（同相）。
    2. **电感元件**：由 $u_L(t) = L\dfrac{\mathrm{d}i_L}{\mathrm{d}t}$：

    $$
    u_L(t) = -\sqrt{2}\omega L I_L \sin(\omega t + \varphi_i) = \sqrt{2}\omega L I_L \cos(\omega t + \varphi_i + 90^\circ)
    $$

    其对应有效值相量为：

    $$
    \dot{U}_L = \omega L I_L \angle(\varphi_i + 90^\circ) = \omega L\mathrm{e}^{\mathrm{j}90^\circ}\cdot I_L\mathrm{e}^{\mathrm{j}\varphi_i} = \mathrm{j}\omega L\dot{I}_L = \mathrm{j}X_L\dot{I}_L
    $$

    即电感电压超前电流 $90^\circ$，感抗 $X_L = \omega L$。

    3. **电容元件**：由 $i_C(t) = C\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$：

    $$
    i_C(t) = -\sqrt{2}\omega C U_C \sin(\omega t + \varphi_u) = \sqrt{2}\omega C U_C \cos(\omega t + \varphi_u + 90^\circ)
    $$

    其对应有效值相量为：

    $$
    \dot{I}_C = \omega C U_C\angle(\varphi_u + 90^\circ) = \mathrm{j}\omega C\dot{U}_C \implies \dot{U}_C = \frac{1}{\mathrm{j}\omega C}\dot{I}_C = -\mathrm{j}\frac{1}{\omega C}\dot{I}_C = -\mathrm{j}X_C\dot{I}_C
    $$

    即电容电流超前电压 $90^\circ$（电压滞后电流 $90^\circ$），容抗 $X_C = \dfrac{1}{\omega C}$。

| 对比维度 | 电阻元件 $R$ | 电感元件 $L$ | 电容元件 $C$ |
| :--- | :--- | :--- | :--- |
| **时域 VCR** | $u_R = R i_R$ | $u_L = L\dfrac{\mathrm{d}i_L}{\mathrm{d}t}$ | $i_C = C\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$ |
| **相量 VCR（阻抗型）** | $\dot{U}_R = R\dot{I}_R$ | $\dot{U}_L = \mathrm{j}\omega L\dot{I}_L = \mathrm{j}X_L\dot{I}_L$ | $\dot{U}_C = \dfrac{1}{\mathrm{j}\omega C}\dot{I}_C = -\mathrm{j}X_C\dot{I}_C$ |
| **相量 VCR（导纳型）** | $\dot{I}_R = G\dot{U}_R$ | $\dot{I}_L = \dfrac{1}{\mathrm{j}\omega L}\dot{U}_L = -\mathrm{j}B_L\dot{U}_L$ | $\dot{I}_C = \mathrm{j}\omega C\dot{U}_C = \mathrm{j}B_C\dot{U}_C$ |
| **有效值关系** | $U_R = R I_R$ | $U_L = \omega L I_L = X_L I_L$ | $I_C = \omega C U_C,\; U_C = X_C I_C$ |
| **相位关系（关联方向）** | $\varphi_u = \varphi_i$（**同相**） | $\varphi_u = \varphi_i + 90^\circ$（**电压超前电流 $90^\circ$**） | $\varphi_i = \varphi_u + 90^\circ$（**电流超前电压 $90^\circ$**） |
| **电抗 / 电纳参数** | 电阻 $R\,(\Omega)$、电导 $G=\frac{1}{R}\,(\mathrm{S})$ | 感抗 $X_L=\omega L\,(\Omega)$、感纳 $B_L=\frac{1}{\omega L}\,(\mathrm{S})$ | 容抗 $X_C=\frac{1}{\omega C}\,(\Omega)$、容纳 $B_C=\omega C\,(\mathrm{S})$ |
| **频率极限特性** | 与频率 $\omega$ 无关 | $\omega\to 0$（直流）短路；$\omega\to\infty$ 开路 | $\omega\to 0$（直流）开路；$\omega\to\infty$ 短路 |

**相量图记忆口诀**：在关联参考方向下，电阻 $\dot{U}_R$ 与 $\dot{I}_R$ 同向；**电感“感电压超”（$\dot{U}_L$ 逆时针超前 $\dot{I}_L$ $90^\circ$）**；**电容“容电流超”（$\dot{I}_C$ 逆时针超前 $\dot{U}_C$ $90^\circ$）**。

---

## 典型解题思路与分析步骤

### 1. 正弦量三要素读取与相位差判定

1. **统一标准形式**：将含 $\sin$ 或负幅值的正弦量一律化为**正幅值 $\cos$ 形式**。常用三角转换：
   - $\sin\alpha = \cos(\alpha - 90^\circ)$
   - $-\cos\alpha = \cos(\alpha \pm 180^\circ)$
   - $-\sin\alpha = \cos(\alpha + 90^\circ)$
2. **核对角频率**：确认两正弦量角频率 $\omega$ 相等，否则无法比较相位差。
3. **计算并归算主值**：求 $\varphi = \varphi_1 - \varphi_2$；若 $|\varphi| > 180^\circ$，加减 $360^\circ$ 的整数倍归入 $[-180^\circ, 180^\circ]$，再据正负号给出超前/滞后结论。

### 2. 同频率正弦量的相量叠加

1. **标准化**：将所有待加减的正弦量统一写成 $\cos$ 形式，明确是用**有效值相量**还是**幅值相量**（全程保持一致，推荐有效值相量）。
2. **极坐标转代数式**：利用 $A\angle\varphi = A\cos\varphi + \mathrm{j}A\sin\varphi$ 展开各相量。
3. **实虚部分别求和**：得到合成相量 $a + \mathrm{j}b$。
4. **定象限转极坐标**：计算模 $\sqrt{a^2+b^2}$ 与幅角 $\varphi$（**必须保留 $a, b$ 各自符号以判定象限**，如第三象限 $-3-\mathrm{j}4 = 5\angle-126.9^\circ$ 而非 $5\angle 53.1^\circ$）。
5. **反变换回时域**：若用有效值相量，补乘 $\sqrt{2}$ 写出 $u(t) = \sqrt{2}U\cos(\omega t + \varphi_u)$。

### 3. 单元件或简单支路的相量模型计算

1. 标明各支路电压、电流的参考方向，确认是否关联（非关联时在 VCR 前加负号）。
2. 根据角频率 $\omega$ 计算感抗 $X_L = \omega L$ 与容抗 $X_C = \frac{1}{\omega C}$。
3. 列写相量 VCR 与相量 KCL/KVL 方程求解，必要时辅以相量图校核相位关系。

---

!!! warning "高频易错点"
    1. **$\sin$ 与 $\cos$ 混用导致相位差错 $90^\circ$**：提取初相角或写相量前，必须统一基准函数（本教材统一为 $\cos$）；如 $\sin(\omega t + 30^\circ) = \cos(\omega t - 60^\circ)$，对应初相为 $-60^\circ$ 而非 $+30^\circ$。
    2. **相量与瞬时值画等号**：写成 $u(t) = 100\angle 30^\circ\,\mathrm{V}$ 属于概念性错误，正确写法为 $u(t) = 100\sqrt{2}\cos(\omega t + 30^\circ)\,\mathrm{V} \leftrightarrow \dot{U} = 100\angle 30^\circ\,\mathrm{V}$。
    3. **漏乘或重乘 $\sqrt{2}$**：有效值相量与幅值相量相差 $\sqrt{2}$ 倍。反变换写瞬时值时，若 $\dot{U}$ 为有效值相量，务必乘 $\sqrt{2}$ 化为幅值。
    4. **求相角时消去分子分母负号导致象限错误**：对 $a + \mathrm{j}b$ 求幅角不可直接计算 $\arctan(b/a)$ 了事，须结合实部 $a$、虚部 $b$ 的符号确定所在象限（第二象限加 $180^\circ$，第三象限减 $180^\circ$）。
    5. **把不同频率正弦量画在同一相量图或直接相量相加**：相量法仅适用于**同一角频率 $\omega$** 的正弦量；不同频率正弦量只能各自求解后在**时域**叠加。
    6. **感抗/容抗与复阻抗混淆**：$X_L = \omega L > 0$、$X_C = \frac{1}{\omega C} > 0$ 均为正实数，而电感、电容的相量比（复阻抗）分别为 $+\mathrm{j}X_L$ 与 $-\mathrm{j}X_C$，不可漏写虚数单位 $\mathrm{j}$ 和负号。

---

## 本章核心公式速查

| 类别 | 核心公式 | 备注 |
| :--- | :--- | :--- |
| **频率与周期** | $f = \dfrac{1}{T},\quad \omega = 2\pi f = \dfrac{2\pi}{T}$ | 工频 $f=50\,\mathrm{Hz} \Rightarrow \omega\approx 314\,\mathrm{rad/s}$ |
| **瞬时值与有效值** | $u(t)=U_{\mathrm{m}}\cos(\omega t+\varphi_u)=\sqrt{2}U\cos(\omega t+\varphi_u)$ | $U = \dfrac{U_{\mathrm{m}}}{\sqrt{2}}$ |
| **欧拉公式与旋转因子** | $\mathrm{e}^{\mathrm{j}\varphi}=\cos\varphi+\mathrm{j}\sin\varphi$，$\pm\mathrm{j}=\mathrm{e}^{\pm\mathrm{j}90^\circ}$，$\dfrac{1}{\mathrm{j}}=-\mathrm{j}$ | 乘 $\mathrm{j}$ 超前 $90^\circ$，乘 $-\mathrm{j}$ 滞后 $90^\circ$ |
| **相量定义与反变换** | $\dot{U}=U\angle\varphi_u=U\mathrm{e}^{\mathrm{j}\varphi_u}$，$\;u(t)=\mathrm{Re}\!\left[\sqrt{2}\dot{U}\mathrm{e}^{\mathrm{j}\omega t}\right]$ | 有效值相量 $\dot{U}=\dot{U}_{\mathrm{m}}/\sqrt{2}$ |
| **微积分相量运算** | $\dfrac{\mathrm{d}}{\mathrm{d}t} \longleftrightarrow \mathrm{j}\omega,\qquad \displaystyle\int(\cdot)\,\mathrm{d}t \longleftrightarrow \dfrac{1}{\mathrm{j}\omega}$ | 时域微积分转化为复代数乘除 |
| **相量 KCL / KVL** | $\displaystyle\sum \dot{I}_k = 0,\qquad \sum \dot{U}_l = 0$ | 仅限同频正弦稳态 |
| **元件相量 VCR** | $\dot{U}_R = R\dot{I}_R,\quad \dot{U}_L = \mathrm{j}\omega L\dot{I}_L,\quad \dot{U}_C = \dfrac{1}{\mathrm{j}\omega C}\dot{I}_C$ | 关联参考方向 |
| **电抗与电纳** | $X_L = \omega L,\; B_L = \dfrac{1}{\omega L},\quad X_C = \dfrac{1}{\omega C},\; B_C = \omega C$ | $X_L, X_C, B_L, B_C > 0$ |
