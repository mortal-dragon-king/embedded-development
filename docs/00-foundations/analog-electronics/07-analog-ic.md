# 第7章 模拟集成电路

!!! abstract "本章定位与核心脉络"
    分立元件电路依赖大容量耦合电容和大阻值电阻，但在硅片集成工艺中，大电容和大电阻占用极高芯片面积且绝对精度差（误差常达 $\pm 20\%$），而**同片相邻晶体管的匹配度极高**（失配可优于 $1\%$）。本章围绕模拟集成电路的核心设计思想展开：**以电流源取代偏置电阻与集电极/漏极负载电阻**（7.1、7.3 节）$\rightarrow$ **以直接耦合差分对抑制零点漂移**（7.2 节）$\rightarrow$ **构建集成运算放大器内部架构并量化实际非理想参数**（7.4、7.5 节）$\rightarrow$ **拓展至变跨导模拟乘法器与低噪声抗干扰设计**（7.6、7.7 节）。

---

## 7.1 模拟集成电路特点与直流偏置技术（电流源电路）

**模拟集成电路（Analog IC）五大工艺设计准则（武理 PPT 7.0 必记）**：

1. **器件对称一致性极佳**：同片相邻晶体管参数高度一致、同处一温场，极适合构成**差分式放大电路**；
2. **用有源器件（电流源）代替大电阻**：大阻值电阻占面积大且精度差，电流源具有**直流电阻小、交流动态电阻大**的天然优势；
3. **广泛采用复合管结构**（如达林顿、共集-共基）以提升输入电阻、放大倍数与带宽；
4. **级间一律采用直接耦合**（片内无法制作 $\mu\text{F}$ 级大容量耦合电容）；
5. **用三极管的发射结代替二极管**（工艺统一、压降匹配更好）。

在模拟集成电路中，电流源兼具两大核心作用：① 为各级放大电路提供稳定的**静态偏置电流**；② 利用其极高的交流动态输出电阻 $R_o$，充当放大管的**有源负载（Active Load）**，在低压电源下获得高电压增益。

### 7.1.1 FET 电流源

1. **基本 MOSFET 镜像电流源（公式推导）**：基准支路管 $T_1$ 的漏栅短接（$v_{DS1}=v_{GS1}$），只要 $V_{DD} > V_{TN}$ 即自动满足 $v_{DS1} > v_{GS1}-V_{TN}$ 而工作于恒流区（饱和区）；镜像管 $T_2$ 与 $T_1$ 栅极相连共享 $V_{GS1}=V_{GS2}$ 且工作于恒流区（$V_{DS2} \ge V_{GS2}-V_{TN}$）。写出两管计及沟道长度调制效应（参数 $\lambda$）的饱和区电流方程：

    $$
    I_{\text{REF}} = I_{D1} = \frac{1}{2}\mu_n C_{ox}\left(\frac{W}{L}\right)_1 (V_{GS1} - V_{TN})^2 (1 + \lambda V_{DS1})
    $$

    $$
    I_O = I_{D2} = \frac{1}{2}\mu_n C_{ox}\left(\frac{W}{L}\right)_2 (V_{GS2} - V_{TN})^2 (1 + \lambda V_{DS2})
    $$

    同片工艺下 $\mu_n C_{ox}, V_{TN}$ 匹配且 $V_{GS1}=V_{GS2}$，两式相除即得：

    $$
    I_O = I_{\text{REF}} \frac{(W/L)_2}{(W/L)_1} \cdot \frac{1+\lambda V_{DS2}}{1+\lambda V_{DS1}}
    $$

    - 当 $T_1, T_2$ 宽长比相同且忽略 $\lambda$ 时，$I_O = I_{\text{REF}}$；改变 $(W/L)_2/(W/L)_1$ 即构成**比例电流源**。
    - 输出电阻较低：$R_o = r_{ds2} \approx \dfrac{1}{\lambda I_O}$，输出电压 $V_{DS2}$ 变化会引起电流偏差。

2. **共源共栅（Cascode）与威尔逊（Wilson）MOS 电流源**：在输出管 $T_2$ 上方串联共栅级联管 $T_4$，视下管输出电阻 $r_{ds2}$ 为上管 $T_4$ 的源极串联电阻 $R_s$，直接套用第 4 章带源极电阻共源输出电阻推导式 $R_o' = r_{ds4} + (1 + g_{m4} r_{ds4})R_s$：

    $$
    R_o = r_{ds4} + (1 + g_{m4} r_{ds4}) r_{ds2} \approx g_{m4} r_{ds4} r_{ds2} \approx g_m r_{ds}^2
    $$

    代价是提高了电流源正常工作的最小输出电压（顺从电压）$V_{O(\min)} \approx 2V_{OV} = 2(V_{GS}-V_{TN})$，压缩了输出摆幅。

### 7.1.2 BJT 电流源（康华光第 7 版 §7.1.2 严格推导）

1. **基本 BJT 镜像电流源**：$T_1$ 集基短接建立基准电流 $I_{\text{REF}} = \dfrac{V_{CC}-V_{BE1}}{R}$。当 $T_1, T_2$ 特性完全匹配（$I_{S1}=I_{S2}, \beta_1=\beta_2=\beta$）时，因 $V_{BE1}=V_{BE2}$，两管集电极与基极电流分别相等：$I_{C1} = I_{C2} = I_O$，$I_{B1} = I_{B2} = \dfrac{I_O}{\beta}$。对 $T_1$ 集电极节点列写 KCL：

    $$
    I_{\text{REF}} = I_{C1} + I_{B1} + I_{B2} = I_O + \frac{2}{\beta} I_O = \left(1 + \frac{2}{\beta}\right) I_O
    $$

    整理即得：

    $$
    I_O = \frac{\beta}{\beta+2} I_{\text{REF}} \approx I_{\text{REF}} \quad (\beta \gg 2), \qquad R_o = r_{ce2} \approx \frac{V_A}{I_O}
    $$

    - **带射极跟随器缓冲的改进镜像源**：在 $T_1$ 集电极与公共基极间加入辅助管 $T_3$，此时 $I_{B3} = \dfrac{I_{B1}+I_{B2}}{1+\beta} = \dfrac{2I_O}{\beta(1+\beta)}$，由 $I_{\text{REF}} = I_O + I_{B3}$ 解得 $I_O = \dfrac{I_{\text{REF}}}{1 + \frac{2}{\beta^2+\beta}}$，基极分流误差由 $\dfrac{2}{\beta}$ 锐减至 $\dfrac{2}{\beta^2+\beta}$。

2. **比例电流源**：在 $T_1, T_2$ 发射极分别串联 $R_{E1}, R_{E2}$。列写两管基-射回路 KVL：$I_{E1}R_{E1} + V_{BE1} = I_{E2}R_{E2} + V_{BE2}$。当电阻压降远大于 $V_{BE1}-V_{BE2}$ 时，$I_O / I_{\text{REF}} \approx I_{E2}/I_{E1} \approx R_{E1}/R_{E2}$，且因射极负反馈使 $R_o$ 提高。

3. **微电流源（Widlar 电流源）严格推导**：仅在输出管 $T_2$ 发射极串联小电阻 $R_E$，利用两管 $V_{BE}$ 差值产生微安级小电流。列写 $T_1, T_2$ 基-射回路 KVL：

    $$
    V_{BE1} = V_{BE2} + I_{E2} R_E \;\Longrightarrow\; I_{E2} R_E = V_{BE1} - V_{BE2}
    $$

    由正向 PN 结指数方程 $I_C \approx I_S e^{V_{BE}/V_T} \implies V_{BE} = V_T \ln\dfrac{I_C}{I_S}$，代入上式（两管匹配 $I_{S1}=I_{S2}$，且 $I_{C1}\approx I_{\text{REF}}$，$I_{E2}\approx I_{C2}=I_O$）：

    $$
    I_O R_E \approx V_T \ln\frac{I_{C1}}{I_S} - V_T \ln\frac{I_{C2}}{I_S} = V_T \ln\frac{I_{\text{REF}}}{I_O}
    $$

    由于 $R_E$ 构成射极电流负反馈，按第 5 章含 $r_{ce}$ 射极偏置输出电阻公式，其动态输出电阻大幅提升至 $R_o \approx r_{ce2}\left[1 + g_{m2}(R_E \parallel r_{be2})\right]$。

4. **BJT 威尔逊（Wilson）电流源严格推导**：三管均匹配（电流放大系数 $\beta$），$T_1, T_2$ 共基极、$T_2$ 集基短接、$T_3$ 射极接 $T_2$ 集电极、$T_3$ 基极接 $T_1$ 集电极：
    - 由 $T_1, T_2$ 匹配得 $I_{C1} = I_{C2}$，$I_{B1} = I_{B2} = \dfrac{I_{C2}}{\beta}$；
    - 对 $T_3$ 发射极节点列 KCL：$I_{E3} = I_{C2} + I_{B1} + I_{B2} = \left(1 + \dfrac{2}{\beta}\right)I_{C2}$；
    - 由 $T_3$ 电流关系得输出电流与基极电流：$I_O = I_{C3} = \dfrac{\beta}{1+\beta}I_{E3} = \dfrac{\beta+2}{\beta+1}I_{C2} \implies I_{C2} = \dfrac{\beta+1}{\beta+2}I_O$，且 $I_{B3} = \dfrac{I_O}{\beta}$；
    - 对 $T_1$ 集电极节点列 KCL：$I_{\text{REF}} = I_{C1} + I_{B3} = I_{C2} + \dfrac{I_O}{\beta} = \left(\dfrac{\beta+1}{\beta+2} + \dfrac{1}{\beta}\right)I_O = \dfrac{\beta^2+2\beta+2}{\beta(\beta+2)}I_O$，即：

        $$
        I_O = \frac{I_{\text{REF}}}{1 + \dfrac{2}{\beta^2+2\beta}}, \qquad R_o \approx \frac{\beta}{2} r_{ce3}
        $$

### 7.1.3 典型电流源性能对比

<figure class="ed-figure" markdown="span">
  ![图 7-1 MOSFET 镜像电流源与多路比例电流源（原书与 WUT 课件）](../../assets/analog/ch07/c07-01-mos-current-mirrors.png)
  <figcaption>图 7-1 MOSFET 镜像电流源（左）与基于宽长比调控的多路比例电流源（右）</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 7-2 BJT 镜像电流源、比例电流源、微电流源与威尔逊电流源](../../assets/analog/ch07/c07-02-bjt-current-sources.png)
  <figcaption>图 7-2 BJT 四类经典偏置电流源：镜像、比例、微电流源（Widlar）与威尔逊（Wilson）电流源</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 7-3 耗尽型 MOS 恒流源（左）、镜像电流源作共射有源负载（中）与作差分有源负载（右）](../../assets/analog/ch07/c07-06-active-load-ce-diff.png)
  <figcaption>图 7-3 耗尽型 MOS 恒流源（$v_{GS}=0$，左）、镜像电流源作共射放大有源负载（中）及作差分有源负载（右，武理 PPT）</figcaption>
</figure>

> **耗尽型 MOS 恒流源（图 7-3 左）**：将 N 沟道耗尽型 MOSFET 的栅源短接（$v_{GS}=0$），只要保证 $V_{DS} > -V_{PN}$（$V_{PN} < 0$）即工作于恒流区，输出恒定电流 $I_O = I_{DSS}$，动态内阻 $r_o = r_{ds} = \dfrac{1}{\lambda I_D}$。

| 电流源类型 | 理想电流关系 | 动态输出电阻 $R_o$ | 核心特点与适用场景 |
| :--- | :--- | :--- | :--- |
| **基本镜像源（MOS / BJT）** | $I_O = I_{\text{REF}}\frac{(W/L)_2}{(W/L)_1}$ / $\frac{\beta}{\beta+2}I_{\text{REF}}$ | $r_{ds2}$ / $r_{ce2}$ | 结构最简，最低输出压降小；受 $\lambda$ 或 $\beta$ 误差影响 |
| **比例电流源（BJT）** | $I_O \approx \frac{R_{E1}}{R_{E2}} I_{\text{REF}}$ | $r_{ce2}[1+g_{m2}(R_{E2}\parallel r_{be2})]$ | 射极负反馈稳定电流，提高 $R_o$ |
| **微电流源（Widlar）** | $I_O R_E = V_T \ln\frac{I_{\text{REF}}}{I_O}$ | $r_{ce2}[1+g_{m2}(R_E\parallel r_{be2})]$ | 用小阻值电阻产生 $\mu\text{A}$ 级输入级偏置电流 |
| **共源共栅 / 威尔逊电流源** | $I_O \approx I_{\text{REF}}$ | $g_m r_{ds}^2$ / $\frac{\beta}{2} r_{ce}$ | 超高输出电阻，适合做高增益有源负载，但最小压降增大 |

---

## 7.2 差分式放大电路

<figure class="ed-figure" markdown="span">
  ![图 7-3 MOSFET 差分式放大电路差模与共模半边等效电路分析](../../assets/analog/ch07/c07-03-mos-diff-half-circuits.png)
  <figcaption>图 7-3 MOSFET 差分式放大电路的差模与共模半边等效电路及双端/单端输出增益公式</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 7-4 BJT 长尾差分式放大电路双入单出共模半边电路与共模抑制比](../../assets/analog/ch07/c07-04-bjt-diff-common-mode.png)
  <figcaption>图 7-4 BJT 差分式放大电路双入单出动态分析：共模半边等效电路与 $K_{\text{CMR}}$ 计算</figcaption>
</figure>

集成运放级间采用**直接耦合**，温度变化或电源波动引起的静态工作点偏移会逐级放大形成**零点漂移（温漂）**。差分放大电路依靠**对称结构**和**公共射极/源极负反馈**，放大差模信号、强烈抑制共模信号与温漂。

### 7.2.1 差模与共模信号分解

任意两输入信号 $v_{I1}, v_{I2}$ 均可唯一分解为差模信号 $v_{Id}$ 与共模信号 $v_{Ic}$：

$$
v_{Id} = v_{I1} - v_{I2}, \qquad v_{Ic} = \frac{v_{I1} + v_{I2}}{2} \quad \Longleftrightarrow \quad v_{I1} = v_{Ic} + \frac{v_{Id}}{2},\; v_{I2} = v_{Ic} - \frac{v_{Id}}{2}
$$

- **共模抑制比（CMRR）**：衡量抑制共模干扰能力的指标，定义为 $K_{\text{CMR}} = \left\lvert \frac{A_{vd}}{A_{vc}} \right\rvert$，常用分贝表示：$K_{\text{CMR}}(\text{dB}) = 20\lg \left\lvert \frac{A_{vd}}{A_{vc}} \right\rvert$。

### 7.2.2 对称差分对的半边电路分析法（严格证明）

对于完全对称的 BJT（或 FET）差分放大电路（长尾电阻 $R_E$ 或恒流源内阻 $R_o$）：

1. **差模激励（$v_{i1} = -v_{i2} = \dfrac{v_{id}}{2}$）——公共端“虚地”证明**：
    电路结构完全对称且输入大小相等、极性相反，故两管交流增量电流必然大小相等、方向相反（$i_{e1} = -i_{e2}$）。流过公共长尾电阻 $R_E$ 的净交流电流及公共发射极（或源极）交流电位为：

    $$
    i_{Re} = i_{e1} + i_{e2} = 0 \quad \Longrightarrow \quad v_e = i_{Re} R_E = 0
    $$

    即公共发射极（源极）对差模信号呈现**交流虚地**！$R_E$ 或恒流源对差模信号不起负反馈作用，拆开后的半边电路就是一个普通共射（或共源）放大电路：

    $$
    v_{o1} = -\frac{\beta R_L'}{r_{be}} \cdot \frac{v_{id}}{2}, \qquad v_{o2} = +\frac{\beta R_L'}{r_{be}} \cdot \frac{v_{id}}{2} \;\Longrightarrow\; A_{vd,\text{双出}} = \frac{v_{o1}-v_{o2}}{v_{id}} = -\frac{\beta R_L'}{r_{be}}
    $$

2. **共模激励（$v_{i1} = v_{i2} = v_{ic}$）——长尾电阻翻倍为 $2R_E$ 证明**：
    电路完全对称且两输入同相同幅，故两管交流电流完全相等（$i_{e1} = i_{e2}$）。公共节点电位为：

    $$
    v_e = (i_{e1} + i_{e2}) R_E = 2 i_{e1} R_E = i_{e1} (2R_E)
    $$

    从单边管子 $T_1$ 看，等效于在 $T_1$ 发射极单独串联了一只阻值为 **$2R_E$**（恒流源则等效为 **$2R_o$**）的电阻！由此直接套用带射极电阻共射公式得单端输出共模增益：

    $$
    A_{vc} = \frac{v_{o1}}{v_{ic}} = -\frac{\beta R_L'}{r_{be} + (1+\beta)(2R_E)} = -\frac{\beta R_L'}{r_{be} + 2(1+\beta)R_E}
    $$

    （双端输出时因完全对称 $v_{o1} = v_{o2}$，故 $v_{oc} = v_{o1} - v_{o2} = 0 \implies A_{vc,\text{双出}} = 0$。）
3. **长尾电阻 vs 恒流源抑制温漂的本质**：增大 $R_E$ 可降低 $A_{vc}$，但直流压降 $I_{EE}R_E$ 会迫使负电源 $V_{EE}$ 极大。采用**恒流源**替代 $R_E$，在很小的直流压降下即可提供极大的交流动态内阻 $R_o$，使 $A_{vc} \to 0$、$K_{\text{CMR}} \to \infty$。

<figure class="ed-figure" markdown="span">
  ![图 7-5 BJT 双入单出差模半电路（左）、恒流源长尾差放（中）与带调零电位器 Rw 差放（右）](../../assets/analog/ch07/c07-07-bjt-diff-improved.png)
  <figcaption>图 7-5 BJT 双入单出差模半电路（左）、带恒流源长尾差分电路（中）与加调零电位器 $R_W$ 的改进差放（右，武理 PPT）</figcaption>
</figure>

> **武理 PPT 高频考题——带调零电位器 $R_W$ 的差分放大电路（图 7-5 右）**：
> 为补偿两管参数不对称产生的零点漂移，在两发射极之间接入小阻值调零电位器 $R_W$（滑动端接恒流源 $I$）。当滑动端位于**中点**时，每边发射极串入交流电阻 $R_W/2$，**它对差模动态指标产生 $(1+\beta)$ 倍影响**：
>
> $$
> A_{vd} = -\frac{\beta R_c}{R_b + r_{be} + (1+\beta)\dfrac{R_W}{2}}, \qquad R_i = 2(R_b + r_{be}) + (1+\beta)R_W
> $$
>
> **双入单出思考题辨析（武理 PPT S57）**：① $T_2$ 侧集电极电阻 $R_c$ **可以短路**（仅从 $T_1$ 集电极单端输出时，$T_2$ 集电极直接接 $+V_{CC}$ 不影响 $T_1$ 差模与共模增益，还可略微增大 $V_{CE2}$）；② 若从 $T_2$ 集电极取输出（相对 $u_{I1}$），则 $A_{vd}$ 为正号；③ 带负载 $R_L$ 时，双端输出等效负载为 $R_c \parallel (R_L/2)$，单端输出为 $R_c \parallel R_L$，因此**带负载时双端 $A_{vd}$ 不一定恰好是单端的 2 倍**（仅空载时严格为 2 倍）！

### 7.2.3 BJT 与 FET 差分放大电路四种组态汇总

下表设电路完全对称；BJT 单边射极串有电阻 $R_e$（无 $R_e$ 时令 $R_e=0$），$R_{be}' = r_{be} + (1+\beta)R_e$，双端输出时单边交流负载 $R_L' = R_C \parallel \frac{R_L}{2}$（FET 为 $R_D \parallel \frac{R_L}{2}$），单端输出时 $R_L' = R_C \parallel R_L$（FET 为 $R_D \parallel R_L$）；忽略 $r_{ce}, r_{ds}$ 影响，长尾交流电阻记为 $R_{EE}$（电阻式为 $R_E$，恒流源式为 $R_o$）。

| 组态（输入/输出） | BJT 差模增益 $A_{vd}$ | BJT 共模增益 $A_{vc}$ | BJT 指标 $R_{id}$ / $R_{od}$ | FET 差模增益 $A_{vd}$ |
| :--- | :--- | :--- | :--- | :--- |
| **双入双出** | $-\frac{\beta R_L'}{R_{be}'}$ | $0$（理想对称） | $2R_{be}'$ / $2R_C$ | $-g_m R_L'$ |
| **双入单出** | $\mp\frac{\beta R_L'}{2R_{be}'}$ | $-\frac{\beta R_L'}{R_{be}' + 2(1+\beta)R_{EE}}$ | $2R_{be}'$ / $R_C$ | $\mp\frac{1}{2} g_m R_L'$ |
| **单入双出** | $-\frac{\beta R_L'}{R_{be}'}$ | $0$（理想对称） | $2R_{be}'$ / $2R_C$ | $-g_m R_L'$ |
| **单入单出** | $\mp\frac{\beta R_L'}{2R_{be}'}$ | $-\frac{\beta R_L'}{R_{be}' + 2(1+\beta)R_{EE}}$ | $2R_{be}'$ / $R_C$ | $\mp\frac{1}{2} g_m R_L'$ |

> **关键结论**：① 单端输入与双端输入的 $A_{vd}$、$R_{id}$ 完全相同（单端输入 $v_{I1}=v_I, v_{I2}=0$ 等效于同时施加 $v_{Id}=v_I$ 与 $v_{Ic}=v_I/2$）；② 单端输出时 $A_{vd}$ 较双端输出**减半**，且存在非零 $A_{vc}$，必须依赖高阻恒流源维持高 $K_{\text{CMR}}$；③ MOSFET 差分对输入电阻 $R_{id} = \infty$，共模增益（单端输出）$A_{vc} = -\frac{g_m R_L'}{1 + 2g_m R_{SS}}$。

### 7.2.4 大信号传输特性

<figure class="ed-figure" markdown="span">
  ![图 7-5 原书图 7.2.13 MOS 差分对归一化大信号传输特性](../../assets/analog/ch07/fig7213-mos-diff-transfer.png)
  <figcaption>图 7-5 原书图 7.2.13：MOSFET 差分式放大电路归一化大信号传输特性曲线</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 7-6 原书图 7.2.14 BJT 差分对大信号 tanh 传输特性](../../assets/analog/ch07/fig7214-bjt-diff-transfer.png)
  <figcaption>图 7-6 原书图 7.2.14：BJT 差分式放大电路大信号传输特性曲线（线性区 $\lvert v_{id}\rvert \le V_T \approx 26\,\mathrm{mV}$）</figcaption>
</figure>

- **BJT 差分对大信号传输特性严格推导**（恒流源尾电流 $I_{EE}$，两管匹配 $I_{ES1}=I_{ES2}=I_{ES}$）：
    1. 两管发射结指数关系为 $i_{E1} = I_{ES}e^{v_{BE1}/V_T}$、$i_{E2} = I_{ES}e^{v_{BE2}/V_T}$。两式相除并代入输入回路 KVL $v_{Id} = v_{BE1} - v_{BE2}$：

        $$
        \frac{i_{E1}}{i_{E2}} = e^{(v_{BE1} - v_{BE2})/V_T} = e^{v_{Id}/V_T} \;\Longrightarrow\; i_{E1} = i_{E2} e^{v_{Id}/V_T}
        $$

    2. 联立公共发射极节点 KCL $i_{E1} + i_{E2} = I_{EE}$ 解得 $i_{E1}, i_{E2}$，再乘以共基电流放大系数 $\alpha$ 即得：

        $$
        i_{C1} = \alpha i_{E1} = \frac{\alpha I_{EE}}{1 + e^{-v_{Id}/V_T}}, \qquad i_{C2} = \alpha i_{E2} = \frac{\alpha I_{EE}}{1 + e^{v_{Id}/V_T}}
        $$

    3. 两式相减并整理为双曲正切函数：

        $$
        i_{C1} - i_{C2} = \alpha I_{EE}\left(\frac{1}{1 + e^{-v_{Id}/V_T}} - \frac{1}{1 + e^{v_{Id}/V_T}}\right) = \alpha I_{EE} \frac{e^{v_{Id}/(2V_T)} - e^{-v_{Id}/(2V_T)}}{e^{v_{Id}/(2V_T)} + e^{-v_{Id}/(2V_T)}} = \alpha I_{EE} \tanh\left(\frac{v_{Id}}{2V_T}\right)
        $$

    - 当 $\lvert v_{Id} \rvert \ll 2V_T$ 时利用 $\tanh x \approx x$，即得小信号线性关系 $i_{C1}-i_{C2} \approx \dfrac{\alpha I_{EE}}{2V_T} v_{Id} = g_m v_{Id}$；线性放大区很窄（约 $\lvert v_{Id} \rvert \le V_T \approx 26\text{ mV}$，串联射极电阻 $R_e$ 可展宽线性区但降低跨导）；
    - 当 $\lvert v_{Id} \rvert \ge 4V_T \approx 100\text{ mV}$ 时，$\tanh(2) \approx 0.964$，一管截止、另一管导通全部尾电流，进入**电流开关状态**（ECL 逻辑门基础）。

- **MOSFET 差分对大信号传输特性严格推导**（尾电流 $I_{SS}$，饱和区 $i_D = K_n(v_{GS}-V_{TN})^2$）：
    1. 由饱和区方程反解 $v_{GS} = V_{TN} + \sqrt{\dfrac{i_D}{K_n}}$，代入输入回路 KVL $v_{Id} = v_{GS1} - v_{GS2}$：

        $$
        v_{Id} = \sqrt{\frac{i_{D1}}{K_n}} - \sqrt{\frac{i_{D2}}{K_n}}
        $$

    2. 两边平方并利用源极节点 KCL $i_{D1} + i_{D2} = I_{SS}$：

        $$
        v_{Id}^2 = \frac{i_{D1} + i_{D2} - 2\sqrt{i_{D1}i_{D2}}}{K_n} = \frac{I_{SS}}{K_n} - \frac{2\sqrt{i_{D1}i_{D2}}}{K_n} \;\Longrightarrow\; 2\sqrt{i_{D1}i_{D2}} = I_{SS} - K_n v_{Id}^2
        $$

    3. 再对上式两边平方得 $4 i_{D1} i_{D2} = (I_{SS} - K_n v_{Id}^2)^2$，代入代数恒等式 $(i_{D1}-i_{D2})^2 = (i_{D1}+i_{D2})^2 - 4i_{D1}i_{D2}$：

        $$
        (i_{D1} - i_{D2})^2 = I_{SS}^2 - (I_{SS} - K_n v_{Id}^2)^2 = 2 K_n I_{SS} v_{Id}^2 - K_n^2 v_{Id}^4 = K_n^2 v_{Id}^2 \left(\frac{2I_{SS}}{K_n} - v_{Id}^2\right)
        $$

    4. 开方（差流与 $v_{Id}$ 同号），且两管均导通要求 $2\sqrt{i_{D1}i_{D2}} = I_{SS} - K_n v_{Id}^2 \ge 0$，即得：

        $$
        i_{D1} - i_{D2} = K_n v_{Id} \sqrt{\frac{2I_{SS}}{K_n} - v_{Id}^2}, \qquad \lvert v_{Id} \rvert \le \sqrt{\frac{I_{SS}}{K_n}} = \sqrt{2}(V_{GSQ}-V_{TN})
        $$

        （其中静态 $I_{DQ} = \dfrac{I_{SS}}{2} = K_n(V_{GSQ}-V_{TN})^2 \implies \sqrt{I_{SS}/K_n} = \sqrt{2}V_{OV}$。）
    - 相比 BJT，MOSFET 差分对具有更宽的大信号线性输入范围（由过驱动电压 $V_{OV} = V_{GSQ}-V_{TN}$ 控制）。

---

## 7.3 带有源负载的差分式放大电路

用**电流镜（如 PMOS 或 PNP 镜像电流源 $T_3, T_4$）**替代电阻负载 $R_D/R_C$，构成集成运放最经典的单端输出输入级（如 NMOS 输入对 $T_1, T_2$ + PMOS 镜像负载 $T_3, T_4$）：

1. **双端变单端且增益不减半（节点 KCL 严格推导）**：
    - 差模输入 $v_{id}$ 下，由对称性 $v_{gs1} = +\dfrac{v_{id}}{2}$、$v_{gs2} = -\dfrac{v_{id}}{2}$，两输入管产生反相小信号电流：

        $$
        i_{d1} = +\frac{1}{2}g_{m1} v_{id}, \qquad i_{d2} = -\frac{1}{2}g_{m1} v_{id}
        $$

    - 电流镜基准管 $T_3$ 接收电流 $i_{d3} = i_{d1}$，经镜像复制到 $T_4$ 漏极（方向由 $V_{DD}$ 向下流入输出节点），故 $i_{d4} = i_{d3} = i_{d1} = +\dfrac{1}{2}g_{m1}v_{id}$；
    - 对输出节点（$T_2$ 漏极与 $T_4$ 漏极连接点）列写 KCL，汇合流出送往负载或输出电阻的总信号电流为：

        $$
        i_o = i_{d4} - i_{d2} = \frac{1}{2}g_{m1}v_{id} - \left(-\frac{1}{2}g_{m1}v_{id}\right) = g_{m1} v_{id}
        $$

        实现**无损失双转单**（相比电阻负载单端输出增益提高 **2 倍**）！
2. **极高的交流负载电阻与增益**：输出端并接 $T_2$ 漏源输出电阻 $r_{ds2}$ 与 $T_4$ 漏源输出电阻 $r_{ds4}$，故：

    $$
    R_{od} = r_{ds2} \parallel r_{ds4} \;\; (\text{BJT: } r_{ce2} \parallel r_{ce4}), \qquad v_o = i_o R_{od} \;\Longrightarrow\; A_{vd} = \frac{v_o}{v_{id}} = g_{m1}(r_{ds2} \parallel r_{ds4}) \;\; (\text{BJT: } g_{m1}(r_{ce2} \parallel r_{ce4}))
    $$

3. **优异的共模抑制能力**：共模信号使 $T_1, T_2$ 产生同向电流，$T_4$ 镜像 $T_3$ 的共模电流恰好与 $T_2$ 的共模电流在输出节点相抵消，显著提升了单端输出时的 $K_{\text{CMR}}$。

---

## 7.4 集成运算放大器内部架构简介（LM741 与 LF356 逐级剖析）

<figure class="ed-figure" markdown="span">
  ![图 7-7 经典 BJT 集成运放 LM741 完整原理图五大模块标注（输入级/偏置电路/中间级/输出级/调零与保护）](../../assets/analog/ch07/c07-08-lm741-full-annotated.png)
  <figcaption>图 7-7 经典 BJT 集成运放 LM741 完整原理图与功能模块划分（复合差放、镜像/微电流源、有源负载、调零与保护，武理 PPT）</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 7-8 LM741 内部核心简化电路（电流通路与节点分析）](../../assets/analog/ch07/c07-05-lm741-internal.png)
  <figcaption>图 7-8 LM741 内部简化等效电路（便于直流基准电流与交流信号极性逐级推演，武理 PPT）</figcaption>
</figure>

### 7.4.1 LM741 逐级深度剖析（武理 PPT 必考知识点）

1. **偏置电路（找基准电流）**：由 $T_{12}, T_{11}, R_5(39\,\text{k}\Omega)$ 构成基准支路，$I_{\text{REF}} = \dfrac{V_{CC} + V_{EE} - 2V_{BE}}{R_5} \approx \dfrac{30 - 1.4}{39\,\text{k}\Omega} \approx 0.73\,\text{mA}$；经 **$T_{11}, T_{10}, R_3(5\,\text{k}\Omega)$ 组成微电流源**为输入级提供仅约 $19\,\mu\text{A}$ 的微小偏置电流，大幅提高输入级输入电阻；经 **$T_{12}, T_{13}$ 构成双端输出镜像电流源**同时为中间级（$I_{C13B}$）与输出级（$I_{C13A}$）提供偏置与有源负载。
2. **输入级（$T_1\sim T_7$，共集-共基复合差放 + 有源负载）**：
    - $T_1, T_2$（NPN 共集）与横向 PNP 管 $T_3, T_4$（共基）复合，兼具**高输入电阻、高差模输入耐压**（利用横向 PNP 发射结耐压高达 $\pm 30\,\text{V}$ 的特性）与宽频带；
    - **静态工作点自稳负反馈机制**：$T^\circ\text{C}\uparrow \to I_{C1}, I_{C2}\uparrow \to I_{C8}\uparrow \xrightarrow{\text{镜像}} I_{C9}\uparrow$，因 $I_{C10}$ 恒定故 $I_{B3}, I_{B4}\downarrow \to I_{C3}, I_{C4}\downarrow$，从而自动抑制温漂！
    - **$T_5, T_6, T_7$ 有源负载**：将双端差模电流无损转换为单端输出电流 $i_{O1} = 2\Delta i_C$，且 $T_7$ 减小 $T_5, T_6$ 基极分流误差并进一步抑制共模信号。
3. **中间级（$T_{16}, T_{17}$ + 密勒电容 $C_c = 30\,\text{pF}$）**：以达林顿复合管构成共射主放大级，以恒流源 $I_{C13B}$ 作有源负载，等效集电极电阻极高，提供全片最主要的电压增益；跨接 $C_c = 30\,\text{pF}$ 利用密勒效应实现片内主极点频率补偿，确保单位增益稳定。
4. **输出级（$T_{14}, T_{20}$ 准互补输出 + $T_{18}, T_{19}$ $V_{BE}$ 倍增 + $T_{15}, T_{21}$ 过流保护）**：$T_{18}, T_{19}$ 构成 $V_{BE}$ 倍增电路消除交越失真；当正半周输出电流 $i_O$ 过大时，$R_9(45\,\Omega)$ 上压降达到 $0.7\,\text{V}$ 使保护管 $T_{15}$ 导通，为 $T_{14}$ 基极分流从而限制最大短路输出电流（负半周由 $R_{10}, T_{21}, T_{23}$ 对称保护）。

### 7.4.2 BiJFET 集成运放 LF356 与两级 CMOS 运放

<figure class="ed-figure" markdown="span">
  ![图 7-9 BiJFET 集成运放 LF356 简化电路（JFET 差分输入 + BJT 差分 + 复合管互补输出与过流保护）](../../assets/analog/ch07/c07-09-lf356-bijfet.png)
  <figcaption>图 7-9 BiJFET 混合工艺集成运放 LF356 简化电路（极高输入电阻、极低偏置电流、高速宽带低噪声，武理 PPT）</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 7-10 经典两级 CMOS 集成运放内部架构](../../assets/analog/a07-active-load-cmos-opamp.svg)
  <figcaption>图 7-10 经典两级 CMOS 集成运放内部架构（有源负载差分级 + 共源级 + 密勒补偿）</figcaption>
</figure>

通用集成运放通常由四部分组成：**输入级**（差分对，高 $R_i$、高 $K_{\text{CMR}}$、低失调）$\rightarrow$ **中间级**（共射/共源有源负载，提供主要电压增益）$\rightarrow$ **输出级**（甲乙类互补跟随器，低 $R_o$、大输出电流）+ **偏置电路**（多路电流源）。

| 运放架构 | 核心拓扑结构 | 典型特征与工程定位 |
| :--- | :--- | :--- |
| **两级 CMOS 运放** | 差分有源负载输入级 + 共源有源负载第二级 + 密勒补偿电容 $C_C$（及调零电阻 $R_Z$） | 输入阻抗极高、功耗低，适合片内电容负载；需用 $R_Z$ 消除密勒电容引入的右半平面零点 |
| **全差分运放** | 双端输入、双端对称输出，配备**共模反馈电路（CMFB）** | 输出动态摆幅加倍、抑制偶次谐波与电源共模干扰；必须依靠 CMFB 锁定输出共模直流电平 |
| **通用双极型 LM741** | 共集-共基复合管差分输入 + 有源负载 $\rightarrow$ 达林顿/共射中间级（内建 $30\text{ pF}$ 密勒补偿）$\rightarrow$ 甲乙类互补输出（$V_{BE}$ 倍增偏置 + 限流保护） | 经典三极点主极点补偿架构，单位增益稳定，高差模耐压，但 $S_R \approx 0.5\text{ V}/\mu\text{s}$ 较低 |
| **电流反馈运放（CFA）** | 同相端高阻输入，内部单位增益缓冲器使反相端呈**低阻电流输入**，经高阻跨阻节点 $Z_t(s)$ 放大输出 | 闭环带宽主要由反馈电阻 $R_f$ 决定，**几乎不受闭环增益制约**；转换速率极高（数百至数千 $\text{V}/\mu\text{s}$） |

---

## 7.5 实际运放的主要参数与工程应用

### 7.5.1 核心非理想参数一览

| 类别 | 康书符号与名称 | 物理含义 / 关系式 | 典型影响与工程对策 |
| :--- | :--- | :--- | :--- |
| **直流失调** | $V_{IO}$（输入失调电压） | 使 $v_O=0$ 需在输入端加的补偿电压；温漂 $\frac{\mathrm{d}V_{IO}}{\mathrm{d}T}$ | 经闭环噪声增益 $(1+R_f/R_1)$ 放大；选用精密/斩波稳零运放或外部调零 |
| **直流失调** | $I_{IB}$、$I_{IO}$（偏置/失调电流） | $I_{IB}=\frac{I_{B1}+I_{B2}}{2}$， $I_{IO}=\lvert I_{B1}-I_{B2}\rvert$ | 在外围电阻上产生附加失调；加**平衡电阻** $R_p = R_1 \parallel R_f$ 可消除 $I_{IB}$ 影响，仅剩 $I_{IO}R_p$ |
| **增益与抑制** | $A_{vo}$、$K_{\text{CMR}}$、$K_{\text{SVR}}$ | 开环增益、共模抑制比、电源抑制比（PSRR） | 同相放大存在共模电压 $v_{Ic}=v_i$，对 $K_{\text{CMR}}$ 要求高于反相放大；电源端加去耦电容 |
| **交流小信号** | $BW_G$（单位增益带宽） | $\lvert A_{vo}(f)\rvert = 1$ 时的频率；单极点下 $GBW = \lvert A_{vf}\rvert \cdot f_H$ | 闭环增益与 $-3\text{ dB}$ 带宽成反比折中（电压反馈运放） |
| **大信号动态** | $S_R$（转换速率） | $S_R = \left.\frac{\mathrm{d}v_o}{\mathrm{d}t}\right\rvert_{\max} = \frac{I_{EE}}{C_C}$ | 摆率不足导致正弦波失真为三角波；决定**满功率带宽** $f_p = \frac{S_R}{2\pi V_{om}}$ |

> **满功率带宽（$f_p$）推导**：输出正弦信号 $v_o(t) = V_{om}\sin(2\pi f t)$ 的最大变化率为 $\left.\frac{\mathrm{d}v_o}{\mathrm{d}t}\right\rvert_{\max} = 2\pi f V_{om}$。为避免压摆率失真，必须满足 $2\pi f V_{om} \le S_R$，故不失真输出峰值幅度 $V_{om}$ 时的最高频率为：
>
> $$
> f_p = \frac{S_R}{2\pi V_{om}}
> $$

### 7.5.2 单电源供电应用要点

<figure class="ed-figure" markdown="span">
  ![图 7-9 原书表 7.5.1 典型集成电路运算放大器参数汇总（上）](../../assets/analog/ch07/t751_p1.png)
  <figcaption>图 7-9 康华光第 7 版原书表 7.5.1：典型集成运算放大器关键非理想参数对照（上）</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 7-10 原书表 7.5.1 典型集成电路运算放大器参数汇总（下）](../../assets/analog/ch07/t751_p2.png)
  <figcaption>图 7-10 康华光第 7 版原书表 7.5.1：典型集成运算放大器关键非理想参数对照（下）</figcaption>
</figure>

<figure class="ed-figure" markdown="span">
  ![图 7-11 单电源运放虚地（VCC/2 偏置）交流放大电路与 NMOS 差分对](../../assets/analog/a07-fet-diff-single-supply.svg)
  <figcaption>图 7-11 NMOS 长尾差分放大电路与单电源运放虚地（$V_{CC}/2$ 偏置）交流放大电路</figcaption>
</figure>

实际嵌入式系统常仅有单电源（如 $+3.3\text{ V}$ 或 $+5\text{ V}$）与地：

1. **构建虚地基准 $V_{\text{REF}}$**：用等值电阻分压产生 $V_{CC}/2$，并接旁路电容滤除电源噪声，**经单位增益电压跟随器缓冲**后作为交流信号的参考“虚地”，防止低阻反馈网络拉偏直流电位。
2. **交流耦合隔直**：输入/输出端串联隔直电容，阻断直流偏置并确保运放工作在线性区中央；同时优先选用**轨到轨输入/输出（RRIO）**运放以充分利用有限供电摆幅。

---

## 7.6 变跨导式模拟乘法器

变跨导模拟乘法器利用 BJT 差分对的跨导与尾电流成正比的特性（$g_m = \frac{I_{EE}}{2V_T}$）：若差模输入小信号 $v_X$（$\lvert v_X\rvert \ll V_T$），尾电流受另一信号线性控制 $i_{EE} = I_0 + k v_Y$，则输出差流 $i_{C1}-i_{C2} \approx \frac{\alpha i_{EE}}{2V_T} v_X$ 中包含乘积项 $v_X v_Y$。

- **吉尔伯特单元（Gilbert Cell）四象限乘法器**：由两组交叉耦合的差分对叠放在下层差分对之上构成。上下交叉相减自然抵消了直流偏置项与单变量线性项，仅保留四象限乘积项：

    $$
    v_o = K v_X v_Y
    $$

- **典型应用**：① **乘法与平方**（$v_X=v_Y$）；② **除法与开方**（将乘法器置于运放负反馈通路，利用虚短反解出 $v_o = -\frac{v_Z}{K v_Y}$ 或 $\sqrt{-v_Z/K}$）；③ **通信调制解调**（双边带抑制载波调制 DSB、同步检波、混频器与压控增益放大器 VGA）。

---

## 7.7 放大电路中的噪声与干扰

- **内部固有噪声**（源于器件内部微观随机涨落，无法彻底消除，只能通过器件选型与电路参数优化降低）：
    1. **热噪声（Johnson-Nyquist 噪声）**：电阻中载流子无规则热运动产生，属白噪声（全频带均匀分布），均方噪声电压 $\overline{v_n^2} = 4kTR\Delta f$（室温 $T=300\text{ K}$ 时 $4kT \approx 1.66\times 10^{-20}\text{ V}^2\cdot\text{s}/\Omega$）。
    2. **散粒噪声（Shot Noise）**：载流子随机离散越过 PN 结势垒产生，属白噪声，均方噪声电流 $\overline{i_n^2} = 2qI_D\Delta f$（$q=1.6\times 10^{-19}\text{ C}$）。
    3. **闪烁噪声（$1/f$ 噪声）**：源于半导体表面复合中心对载流子的随机俘获与释放，功率谱密度与 $1/f$ 成正比，在低频段（低于拐角频率 $f_c$）占主导。
- **噪声评价指标**：常折合到输入端用等效输入噪声电压谱密度 $e_n$（$\text{nV}/\sqrt{\text{Hz}}$）与噪声电流谱密度 $i_n$（$\text{pA}/\sqrt{\text{Hz}}$）表征；系统指标为信噪比 $SNR$ 与噪声系数 $NF = 10\lg(SNR_i / SNR_o)$。多级放大器总噪声主要由**第一级**决定，故前置级应具备**低噪声、高增益**。
- **外部干扰及抑制手段**：电源纹波（本地陶瓷+电解去耦电容、LDO 稳压）；地环路耦合（模拟地与数字地分区并单点汇合）；空间电磁/静电耦合（金属屏蔽、双绞线布线、采用差分传输配合高 $K_{\text{CMR}}$ 放大器）。

---

## 典型解题思路与分析步骤

1. **电流源偏置分析**：先由基准支路列 KVL 求 $I_{\text{REF}}$（BJT 取 $V_{BE}\approx 0.7\text{ V}$，MOS 用 $I_D = K_n(V_{GS}-V_{TN})^2$）；再按镜像/比例/微电流源公式求 $I_O$，最后验算输出管是否处于放大区/恒流区（$V_{CE} > V_{CES}$ 或 $V_{DS} \ge V_{GS}-V_{TN}$）。
2. **差分电路静态与动态计算**：
    - **静态（Q 点）**：令 $v_{I1}=v_{I2}=0$，由尾电流源或长尾电阻求 $I_{EE}$，对称平分得 $I_{EQ} = I_{EE}/2$（MOS 为 $I_{DQ} = I_{SS}/2$），进而算出 $r_{be}$ 或 $g_m$。
    - **动态（$A_{vd}, A_{vc}, K_{\text{CMR}}$）**：严格区分输入/输出接法（双/单端）；画**差模半边电路**（尾节点接地，双端输出时 $R_L$ 折半）求 $A_{vd}, R_{id}, R_{od}$；画**共模半边电路**（尾电阻翻倍为 $2R_E$ 或 $2R_o$）求 $A_{vc}$。
3. **实际运放误差与带宽校核**：
    - 直流总输出失调估算（最坏情况绝对值叠加）：$\lvert V_{Oo}\rvert \le \left(1+\frac{R_f}{R_1}\right)\left(\lvert V_{IO}\rvert + \lvert I_{B1}R_{\text{eq1}} - I_{B2}R_{\text{eq2}}\rvert\right)$。
    - 高频大信号校核：同时检查小信号带宽 $f \le BW_G / \lvert A_{vf}\rvert$ 与大信号满功率带宽 $f \le f_p = S_R / (2\pi V_{om})$，取二者较小值。

!!! warning "高频易错点"
    1. **共模半边电路漏乘 $2$**：画共模半边等效电路时，公共尾电阻 $R_E$（或恒流源内阻 $R_o$）流过两管之和电流 $2i_e$，单边必须等效为 **$2R_E$**（或 $2R_o$），极易漏写系数 $2$。
    2. **双端输出负载电阻 $R_L$ 折半**：双端输出接浮地负载 $R_L$ 时，负载中点为差模交流地，半边电路的交流负载是 $R_C \parallel \frac{R_L}{2}$，而非 $R_C \parallel R_L$。
    3. **单端输入误认为 $A_{vd}$ 减半**：$A_{vd}$ 是否减半只取决于**输出方式**（双端 vs 单端），与输入方式（双端 vs 单端）无关！但单端输入会伴随大小等于 $\frac{1}{2}v_I$ 的共模输入分量。
    4. **有源负载差分对误套电阻负载公式**：电流镜有源负载实现了双端转单端电流叠加，单端输出增益为完整的 $g_{m1}(r_{ds2}\parallel r_{ds4})$，**不除以 2**。
    5. **混淆 $BW_G$ 与 $f_p$**：小信号下高频截止受限于单位增益带宽 $BW_G$；大信号输出（如数伏峰值正弦波）往往先触及转换速率上限 $f_p = \frac{S_R}{2\pi V_{om}}$ 而出现三角波失真。
    6. **微电流源迭代求解**：公式 $I_O R_E = V_T \ln(I_{\text{REF}}/I_O)$ 是超越方程，已知 $R_E$ 求 $I_O$ 需试算迭代，已知目标 $I_O$ 选 $R_E$ 则可直接代入求解。

---

## 常见疑难问题解答（辅导书精粹）

<figure class="ed-figure" markdown="span">
  ![图 7-13 辅导书原图：BJT 共基极输出特性、微电流源温度补偿原理与三级直接耦合集成放大电路](../../assets/analog/guide/g07-01-ic-qa.png)
  <figcaption>图 7-13 辅导书原图：BJT 放大区判据（左，图 7.2.1）、微电流源温补结构（中，图 7.2.2）与三级直耦集成放大电路（右，图 7.2.3）</figcaption>
</figure>

### Q1：如何保证电流源三极管始终在放大区？怎样提高输出电阻 $r_o$ 与电流稳定性？
1. **为何 $V_{CB}=0$ 时 BJT 仍在放大区（图 7-13 左）**：由共基极输出特性可知，集电结内建电场在 $V_{CB} > -0.4\,\text{V}$ 时仍能有效收集载流子，因此镜像电流源基准管 $T_1$ 的集-基短接（$V_{CB1}=0,\; V_{CE1}=0.7\,\text{V}$）完全稳定工作在放大区；MOS 镜像源基准管 $V_{DS1}=V_{GS1} > V_{GS1}-V_{TN}$ 同理恒处于饱和区。
2. **提高输出电阻 $r_o$**：对 MOS，$r_o = \dfrac{1}{\lambda I_O}$；要提高 $r_o$ 须减小 $I_O$ 或增大沟道长度 $L$（减小 $\lambda$），或采用 **Cascode（串级）电流源**将输出电阻放大约 $g_m r_{ds}$ 倍。
3. **提高温度稳定性（图 7-13 中）**：由于集成对管 $T_1, T_2$ 制作在同一硅片上、温度特性一致，且 $T_2$ 发射极串入 $R_{e2}$ 形成直流电流负反馈，温度升高时 $T_1, T_2$ 相互补偿，使 $I_O$ 极其稳定。

### Q2：三级直接耦合模拟集成电路如何分析静态工作点？（“从输出倒推输入”绝招！图 7-13 右）
在图 7-13（右）三级直耦放大器中（差分 $T_1, T_2$ + PNP 共射 $T_3$ + NPN 共集 $T_4$），各级静态紧密耦合无法独立算，**必须根据输出零电位要求（$v_i=0$ 时 $v_O=0$）由输出级逐级倒推至输入级**（$\beta=50,\; |V_{BE}|=0.6\,\text{V}$）：

1. **输出级 $T_4$**：由 $v_O=0 \implies I_{E4} = \dfrac{0 - (-15)}{3\,\text{k}\Omega} = 5\,\text{mA} \implies I_{B4} = \dfrac{I_{E4}}{1+\beta} \approx 0.1\,\text{mA}$，且 $V_{B4} = 0 + 0.6 = +0.6\,\text{V}$；
2. **中间级 $T_3$**：$I_{Rc3} = \dfrac{0.6 - (-15)}{20\,\text{k}\Omega} = 0.78\,\text{mA} \implies I_{C3} = I_{Rc3} + I_{B4} = 0.88\,\text{mA} \implies I_{B3} = \dfrac{0.88}{50} \approx 0.018\,\text{mA}$；
3. **输入差分级 $T_1, T_2$**：$I_{C2} = \dfrac{100\,\mu\text{A}}{2} = 0.05\,\text{mA}$，流过 $R_{c2}$ 的电流为 $I_{C2} + I_{B3} = 0.068\,\text{mA}$；由 $T_3$ 发射结压降 $V_{EB3} = 0.6\,\text{V}$（题给 $-V_{BE3}=0.3\,\text{V}$ 时 $R_{c2} = \dfrac{0.3}{0.068} \approx 4.41\,\text{k}\Omega$），即一次性反解出调零电阻 $R_{c2}$！

### Q3：读懂复杂模拟集成电路（如 LM741）的“三步读图法”
1. **定用途**：从名称和架构抓目标指标（如高增益、高 $K_{CMR}$、低零漂）；
2. **找通路、化整为零**：顺信号流拆出**偏置电路（各种电流源）→ 输入级（差分）→ 中间级（高增益共射+有源负载）→ 输出级（甲乙类互补对称）**；
3. **化简偏置**：将全部恒流源偏置支路替换为理想电流源符号，主信号通路瞬间清晰可见！

## 经典习题与综合例题精解

<figure class="ed-figure" markdown="span">
  ![图 7-14 辅导书原图：第 7 章经典习题电路（题 7.1.2 多路电流源、题 7.1.3 串级电流源、题 7.2.3 MOS 差分对与题 7.4.2 有源负载 CMOS 差分）](../../assets/analog/guide/g07-02-ic-ex.png)
  <figcaption>图 7-14 辅导书原图：多路比例 NMOS 电流源（左上，题 7.1.2）、Cascode 串级电流源（右上，题 7.1.3）、NMOS 差分对（左下，题 7.2.3）与有源负载 CMOS 差分放大电路（右下，题 7.4.2）</figcaption>
</figure>

??? example "题 7.1.2：多路输出 MOSFET 比例电流源基准电流与总输出计算"
    **题目**：如图 7-14（左上，图题 7.1.2），$V_{DD}=+5\,\text{V},\; -V_{SS}=-5\,\text{V}$，5 只 NMOS 管 $V_{TN}=2\,\text{V},\; \lambda=0$，其中 $K_{n2}=K_{n3}=K_{n4}=K_{n5}=0.25\,\text{mA/V}^2$，$K_{n1}=0.10\,\text{mA/V}^2$。求基准电流 $I_{\text{REF}}$ 及并联输出总电流 $I$。

    **解答**：

    1. 由 $T_1, T_2$ 串联有 $I_{D1} = I_{D2}$，即 $0.10(V_{GS1}-2)^2 = 0.25(V_{GS2}-2)^2 \implies V_{GS2} = 0.632 V_{GS1} + 0.736$；
    2. 又两管跨接总压降 $V_{GS1} + V_{GS2} = V_{DD} - (-V_{SS}) = 10\,\text{V}$，联立解得 $V_{GS1} = 5.676\,\text{V},\; V_{GS2} = 4.324\,\text{V}$；
    3. 基准电流 $I_{\text{REF}} = K_{n1}(V_{GS1}-2)^2 = 0.10\times (3.676)^2 \approx \mathbf{1.35\,\text{mA}}$；
    4. 因 $T_3, T_4, T_5$ 与 $T_2$ 共栅且参数完全相同，总输出电流 **$I = I_{D3} + I_{D4} + I_{D5} = 3 I_{\text{REF}} = \mathbf{4.05\,\text{mA}}$**。

??? example "题 7.1.3：Cascode（串级）MOS 电流源最小顺从电压与超高输出电阻计算"
    **题目**：如图 7-14（右上，图题 7.1.3），$\mu_n C_{ox}=160\,\mu\text{A/V}^2,\; V_{TN}=0.6\,\text{V},\; \lambda=0.05\,\text{V}^{-1}$，$L=1\,\mu\text{m},\; W_1=W_3=4\,\mu\text{m},\; W_2=W_4=40\,\mu\text{m}$，$I_{\text{REF}}=20\,\mu\text{A}$。求输出电流 $I_O$、最小允许输出电压 $V_{O\min}$ 及输出电阻 $R_o$。

    **解答**：

    1. **比例电流**：$\dfrac{I_{D2}}{I_{D1}} = \dfrac{(W/L)_2}{(W/L)_1} = \dfrac{40}{4} = 10 \implies I_O = I_{D4} = I_{D2} = \mathbf{200\,\mu\text{A}}$；
    2. **过驱动电压与最小顺从电压**：由 $I_{D1} = \dfrac{1}{2}\mu_n C_{ox}\left(\dfrac{W}{L}\right)_1 V_{OV}^2 \implies 20 = \dfrac{1}{2}\times 160\times 4\times V_{OV}^2 \implies V_{OV} = 0.25\,\text{V}$，故 $V_{GS} = 0.6 + 0.25 = 0.85\,\text{V}$。确保 $T_2, T_4$ 均在饱和区需 $V_{O\min} = V_{GS2} + V_{OV4} = 0.85 + 0.25 = \mathbf{1.10\,\text{V}}$（相比简单镜像增加了约 $V_{TN}$ 的压降开销）；
    3. **超高输出电阻**：$r_{ds2} = r_{ds4} = \dfrac{1}{\lambda I_O} = \dfrac{1}{0.05\times 0.2\,\text{mA}} = 100\,\text{k}\Omega$，$g_{m4} = \dfrac{2I_O}{V_{OV}} = 1.6\,\text{mS}$：

        $$
        R_o \approx r_{ds2} + (1 + g_{m4}r_{ds4})r_{ds2} \approx g_{m4}r_{ds4}r_{ds2} = 1.6\times 10^{-3}\times (10^5)^2 = \mathbf{16\,\text{M}\Omega}
        $$

??? example "题 7.2.3：NMOS 源极耦合差分放大器单端输出 $A_{vd2}, A_{vc2}, K_{\text{CMR}}$ 完整计算"
    **题目**：如图 7-14（左下，图题 7.2.3），$V_{DD}=+5\,\text{V},\; -V_{SS}=-5\,\text{V},\; I_O=0.2\,\text{mA}$，尾恒流源内阻 $r_o = 100\,\text{k}\Omega$，$R_{d1}=R_{d2}=R_d=10\,\text{k}\Omega$，$K_n'(W/L) = 3\,\text{mA/V}^2$（即 $K_n = 1.5\,\text{mA/V}^2$），忽略 $r_{ds}$。求单端输出 $v_{O2}$ 的 $A_{vd2}, A_{vc2}$ 及 $K_{\text{CMR}}$。

    **解答**：

    1. **静态与跨导**：每管 $I_{D1}=I_{D2}=I_O/2=0.1\,\text{mA}$，过驱动电压 $V_{GSQ}-V_{TN} = \sqrt{\dfrac{0.1}{1.5}} \approx 0.258\,\text{V}$，故 $g_m = 2K_n(V_{GSQ}-V_{TN}) \approx \mathbf{0.775\,\text{mS}}$；
    2. **单端差模增益**（注意单端输出取半，且 $v_{O2}$ 与 $v_{id}=v_{i1}-v_{i2}$ 同相）：

        $$
        A_{vd2} = +\frac{1}{2}g_m R_d = +\frac{1}{2}\times 0.775\times 10 \approx \mathbf{+3.88}
        $$

    3. **共模增益与共模抑制比**（共模半边电路尾内阻翻倍为 $2r_o = 200\,\text{k}\Omega$！）：

        $$
        A_{vc2} = -\frac{g_m R_d}{1 + 2 g_m r_o} = -\frac{0.775\times 10}{1 + 2\times 0.775\times 100} \approx \mathbf{-0.0497}
        $$

        $$
        K_{\text{CMR}} = \left|\frac{A_{vd2}}{A_{vc2}}\right| = \frac{3.88}{0.0497} \approx \mathbf{78} \quad (20\lg 78 \approx \mathbf{37.8\,\text{dB}})
        $$

??? example "题 7.4.2：带电流镜有源负载的 CMOS 差分放大电路（不减半单端高增益！）"
    **题目**：如图 7-14（右下，图题 7.4.2），$\pm 5\,\text{V}$ 供电，$K_{n5}=K_{n6}=K_{n7}=K_{n8}=10\,\mu\text{A/V}^2$，$V_{TN1\sim 8}=2.33\,\text{V}$，$K_{n1}=K_{n2}=K_{p3}=K_{p4}=45\,\mu\text{A/V}^2$，$\lambda=0.05\,\text{V}^{-1}$。求基准电流 $I_{\text{REF}}$ 及差模增益 $A_{vd2}$。

    **解答**：

    1. **三管串联基准偏置**：$T_5, T_6, T_7$ 完全对称平分 $10\,\text{V}$ 电源，故 $V_{GS7} = 10/3 = 3.33\,\text{V}$，基准电流 $I_{\text{REF}} = I_O = 10\times (3.33 - 2.33)^2 = \mathbf{10\,\mu\text{A}}$，差分对每管 $I_{D1} = I_{D2} = \mathbf{5\,\mu\text{A}}$；
    2. **跨导与有源负载输出电阻**：$g_{m1} = 2\sqrt{K_{n1}I_{D1}} = 2\sqrt{45\times 5} = \mathbf{30\,\mu\text{S}}$；$r_{ds2} = r_{ds4} = \dfrac{1}{\lambda I_{D2}} = \dfrac{1}{0.05\times 5\,\mu\text{A}} = 4\,\text{M}\Omega \implies r_{ds2}\parallel r_{ds4} = \mathbf{2\,\text{M}\Omega}$；
    3. **单端输出差模电压增益**（电流镜将 $i_{d1}$ 翻折到 $v_{O2}$ 节点与 $i_{d2}$ 同向相加，**增益不除以 2**！）：

        $$
        A_{vd2} = g_{m1}(r_{ds2} \parallel r_{ds4}) = 30\,\mu\text{S} \times 2\,\text{M}\Omega = \mathbf{60}
        $$

        当输入差模 $v_{id} = 10\,\mu\text{V}$ 时，输出 $v_{O2} = 60\times 10\,\mu\text{V} = 600\,\mu\text{V}$！

---

## 本章核心公式速查

| 主题 | 核心公式 | 说明 |
| :--- | :--- | :--- |
| **MOS 镜像电流源** | $I_O = I_{\text{REF}}\frac{(W/L)_2}{(W/L)_1}\frac{1+\lambda V_{DS2}}{1+\lambda V_{DS1}}$ | $R_o = r_{ds2}$；Cascode 提升至 $g_m r_{ds}^2$ |
| **BJT 微电流源** | $I_O R_E = V_T \ln\frac{I_{\text{REF}}}{I_O}$ | $V_T \approx 26\text{ mV}$（$300\text{ K}$） |
| **共模抑制比** | $K_{\text{CMR}} = \left\lvert \frac{A_{vd}}{A_{vc}} \right\rvert$，$K_{\text{CMR}}(\text{dB}) = 20\lg \left\lvert \frac{A_{vd}}{A_{vc}} \right\rvert$ | 恒流源尾偏置大幅提高 $K_{\text{CMR}}$ |
| **BJT 差分增益（双出）** | $A_{vd} = -\frac{\beta R_L'}{r_{be}+(1+\beta)R_e}$，$R_{id}=2[r_{be}+(1+\beta)R_e]$ | 单端输出 $A_{vd}$ 减半；$R_L'=R_C\parallel \frac{R_L}{2}$（双出） |
| **有源负载差分增益** | $A_{vd} = g_{m1}(r_{ds2}\parallel r_{ds4})$（MOS）或 $g_{m1}(r_{ce2}\parallel r_{ce4})$（BJT） | 单端输出且增益不减半 |
| **满功率带宽与摆率** | $f_p = \frac{S_R}{2\pi V_{om}}$，$S_R = \left.\frac{\mathrm{d}v_o}{\mathrm{d}t}\right\rvert_{\max} = \frac{I_{EE}}{C_C}$ | 避免大信号压摆率失真 |
| **平衡电阻** | $R_p = R_1 \parallel R_f$ | 消除 $I_{IB}$ 引起的直流失调 |
| **热噪声与散粒噪声** | $\overline{v_n^2} = 4kTR\Delta f$，$\overline{i_n^2} = 2qI_D\Delta f$ | 电阻热噪声与 PN 结散粒噪声均方值 |
