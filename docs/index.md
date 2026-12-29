---
title: 首页
hide:
  - navigation
  - toc
---

<div class="ed-hero">
  <div class="ed-aurora" aria-hidden="true">
    <div class="ed-orb ed-orb-1"></div>
    <div class="ed-orb ed-orb-2"></div>
    <div class="ed-orb ed-orb-3"></div>
    <div class="ed-orb ed-orb-4"></div>
  </div>

  <div class="ed-hero-grid">
    <div>
      <div class="ed-kicker">
        <span class="ed-pulse-dot"></span>
        EE &amp; EMBEDDED SYSTEMS LAB // KNOWLEDGE BASE
      </div>
      <h1 class="ed-hero-title">Embedded Development</h1>
      <p class="ed-hero-desc">
        面向电子信息与嵌入式工程的个人全栈知识库。贯通<strong>电路分析、模电、数电、信号与线性系统</strong>等理工科底层理论，以及 <strong>嵌入式 C、51、STM32、ESP32、RTOS、外设总线与工程排错</strong>的完整实践档案。
      </p>

      <div class="ed-spectrum-pills">
        <span class="ed-pill p-amber">电路分析</span>
        <span class="ed-pill p-rose">模拟电子</span>
        <span class="ed-pill p-cyan">数字电子</span>
        <span class="ed-pill p-violet">信号与系统</span>
        <span class="ed-pill p-cyan">Embedded C</span>
        <span class="ed-pill p-green">51 · STM32 · ESP32 · RTOS</span>
      </div>

      <div class="ed-hero-actions">
        <a class="ed-btn ed-btn-primary" href="00-foundations/">探索电子与信号基础 &rarr;</a>
        <a class="ed-btn ed-btn-ghost" href="02-mcu/">单片机与嵌入式平台</a>
        <a class="ed-btn ed-btn-ghost" href="troubleshooting/">踩坑排错手册</a>
      </div>
    </div>

    <div class="ed-lab-shell" aria-label="交互式虚拟信号与逻辑实验室">
      <div class="ed-lab-top">
        <div class="ed-lab-dots"><i></i><i></i><i></i></div>
        <div class="ed-lab-title" id="ed-lab-title">OSCILLOSCOPE // CH1-CH2 ANALOG</div>
      </div>

      <div class="ed-lab-tabs" role="tablist">
        <button type="button" class="ed-lab-tab is-active" data-mode="analog">模电示波器</button>
        <button type="button" class="ed-lab-tab" data-mode="digital">逻辑分析仪</button>
        <button type="button" class="ed-lab-tab" data-mode="spectrum">FFT 频谱</button>
      </div>

      <div class="ed-canvas-box">
        <canvas id="ed-signal-canvas"></canvas>
      </div>

      <div class="ed-lab-stats">
        <div id="ed-stat-1"><span>CH1 AM</span><b>3.30 Vpp</b></div>
        <div id="ed-stat-2"><span>FREQ</span><b>10.0 kHz</b></div>
        <div id="ed-stat-3"><span>PHASE</span><b>+45.0°</b></div>
      </div>
    </div>
  </div>
</div>

<!-- ====================================================================== -->
<div class="ed-sec-head">
  <div class="ed-sec-title">
    <span class="ed-sec-num">01</span>
    电子信息与信号基石
  </div>
  <span class="ed-sec-sub">从电路模型、器件物理到数字逻辑与频域分析</span>
</div>

<div class="ed-bento-grid">
  <a class="ed-bento-card ed-col-3 ed-theme-amber" href="00-foundations/circuit-analysis/">
    <div class="ed-card-top">
      <div class="ed-icon-box" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M2 12h4l2-5 3 10 3-10 2 5h6"/>
        </svg>
      </div>
      <span class="ed-arrow">&rarr;</span>
    </div>
    <h3>电路分析</h3>
    <p>KCL/KVL、戴维南等效、动态电路三要素、相量法、RLC 谐振与二端口网络。</p>
    <div class="ed-tags">
      <span class="ed-tag">KCL / KVL</span>
      <span class="ed-tag">相量法</span>
      <span class="ed-tag">RLC</span>
    </div>
  </a>

  <a class="ed-bento-card ed-col-3 ed-theme-rose" href="00-foundations/analog-electronics/">
    <div class="ed-card-top">
      <div class="ed-icon-box" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 12c2.5-6 5.5-6 8 0s5.5 6 8 0"/>
          <path d="M19 6v12"/>
        </svg>
      </div>
      <span class="ed-arrow">&rarr;</span>
    </div>
    <h3>模拟电子技术</h3>
    <p>二极管、BJT / MOSFET 放大与开关电路、运放应用、负反馈、有源滤波与电源。</p>
    <div class="ed-tags">
      <span class="ed-tag">MOSFET</span>
      <span class="ed-tag">运放</span>
      <span class="ed-tag">电源</span>
    </div>
  </a>

  <a class="ed-bento-card ed-col-3 ed-theme-cyan" href="00-foundations/digital-electronics/">
    <div class="ed-card-top">
      <div class="ed-icon-box" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M2 16h4V8h5v8h4V8h5v8h2"/>
        </svg>
      </div>
      <span class="ed-arrow">&rarr;</span>
    </div>
    <h3>数字电子技术</h3>
    <p>逻辑代数与卡诺图、组合逻辑、触发器与时序状态机、ADC / DAC 与存储器。</p>
    <div class="ed-tags">
      <span class="ed-tag">卡诺图</span>
      <span class="ed-tag">触发器</span>
      <span class="ed-tag">FSM</span>
    </div>
  </a>

  <a class="ed-bento-card ed-col-3 ed-theme-violet" href="00-foundations/signals-and-systems/">
    <div class="ed-card-top">
      <div class="ed-icon-box" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 20V14"/><path d="M8 20V8"/><path d="M12 20V4"/><path d="M16 20V10"/><path d="M20 20V15"/>
        </svg>
      </div>
      <span class="ed-arrow">&rarr;</span>
    </div>
    <h3>信号与线性系统</h3>
    <p>LTI 卷积、傅里叶级数/变换、拉普拉斯变换、Z 变换、采样定理与系统频响。</p>
    <div class="ed-tags">
      <span class="ed-tag">FFT</span>
      <span class="ed-tag">Laplace</span>
      <span class="ed-tag">H(z)</span>
    </div>
  </a>
</div>

<!-- ====================================================================== -->
<div class="ed-sec-head">
  <div class="ed-sec-title">
    <span class="ed-sec-num">02</span>
    嵌入式语言与外设总线
  </div>
  <span class="ed-sec-sub">贴近硬件内存的 C 语言编程与跨芯片外设驱动</span>
</div>

<div class="ed-bento-grid">
  <a class="ed-bento-card ed-col-7 ed-theme-indigo" href="01-embedded-c/">
    <div class="ed-card-top">
      <span class="ed-badge">LANG // EMBEDDED C</span>
      <span class="ed-arrow">&rarr;</span>
    </div>
    <h3>嵌入式 C 语言核心专题</h3>
    <p>指针与内存布局、寄存器位操作、<code>volatile</code>/<code>const</code> 语义、结构体对齐、环形缓冲区、回调机制与非阻塞状态机。</p>
    <div class="ed-mini-code">
      <span class="cm">/* Memory-mapped register access */</span><br/>
      <span class="kw">#define</span> <span class="fn">REG32</span>(addr) (*( <span class="kw">volatile</span> uint32_t * )(addr))<br/>
      <span class="fn">REG32</span>(<span class="num">0x4001080C</span>) |= (<span class="num">1UL</span> &lt;&lt; <span class="num">5</span>);
    </div>
    <div class="ed-tags">
      <span class="ed-tag">Pointers</span>
      <span class="ed-tag">Bitwise</span>
      <span class="ed-tag">RingBuffer</span>
      <span class="ed-tag">FSM</span>
      <span class="ed-tag">CMake / GCC</span>
    </div>
  </a>

  <a class="ed-bento-card ed-col-5 ed-theme-cyan" href="02-peripherals/">
    <div class="ed-card-top">
      <span class="ed-badge">BUS // PERIPHERALS</span>
      <span class="ed-arrow">&rarr;</span>
    </div>
    <h3>外设驱动与通信时序</h3>
    <p>跨平台外设原理、驱动解耦封装与示波器/逻辑分析仪实测波形分析，覆盖常见片上外设与串行总线协议。</p>
    <div class="ed-tags">
      <span class="ed-tag">GPIO / EXTI</span>
      <span class="ed-tag">TIM / PWM</span>
      <span class="ed-tag">UART / DMA</span>
      <span class="ed-tag">I2C</span>
      <span class="ed-tag">SPI</span>
      <span class="ed-tag">CAN</span>
      <span class="ed-tag">ADC / DAC</span>
    </div>
  </a>
</div>

<!-- ====================================================================== -->
<div class="ed-sec-head">
  <div class="ed-sec-title">
    <span class="ed-sec-num">03</span>
    单片机与嵌入式平台矩阵
  </div>
  <span class="ed-sec-sub">按芯片架构与实时系统独立归档，随学习进度持续扩展</span>
</div>

<div class="ed-mcu-grid">
  <a class="ed-bento-card ed-theme-amber" href="02-mcu/c51/">
    <div class="ed-card-top">
      <span class="ed-badge">8051</span>
      <span class="ed-arrow">&rarr;</span>
    </div>
    <h3>51 系列</h3>
    <p>STC89C52 / STC15 / STC32 架构、SFR 寄存器直驱、定时中断与经典外设。</p>
    <div class="ed-tags"><span class="ed-tag">Keil C51</span><span class="ed-tag">STC</span></div>
  </a>

  <a class="ed-bento-card ed-theme-cyan" href="02-mcu/stm32/">
    <div class="ed-card-top">
      <span class="ed-badge">CORTEX-M</span>
      <span class="ed-arrow">&rarr;</span>
    </div>
    <h3>STM32 系列</h3>
    <p>F1 / F4 / H7、时钟树、NVIC、DMA、HAL / LL 库与底层寄存器开发。</p>
    <div class="ed-tags"><span class="ed-tag">STM32</span><span class="ed-tag">HAL / LL</span></div>
  </a>

  <a class="ed-bento-card ed-theme-rose" href="02-mcu/esp32/">
    <div class="ed-card-top">
      <span class="ed-badge">IOT / RF</span>
      <span class="ed-arrow">&rarr;</span>
    </div>
    <h3>ESP32 系列</h3>
    <p>ESP32 / S3 / C3、ESP-IDF 构建框架、Wi-Fi / BLE 协议栈与低功耗物联网。</p>
    <div class="ed-tags"><span class="ed-tag">ESP-IDF</span><span class="ed-tag">BLE / Wi-Fi</span></div>
  </a>

  <a class="ed-bento-card ed-theme-emerald" href="02-mcu/rtos/">
    <div class="ed-card-top">
      <span class="ed-badge">RTOS</span>
      <span class="ed-arrow">&rarr;</span>
    </div>
    <h3>实时操作系统</h3>
    <p>FreeRTOS / RT-Thread 任务调度、消息队列、信号量、互斥锁与堆栈管理。</p>
    <div class="ed-tags"><span class="ed-tag">FreeRTOS</span><span class="ed-tag">RT-Thread</span></div>
  </a>

  <a class="ed-bento-card ed-theme-violet" href="02-mcu/embedded-linux/">
    <div class="ed-card-top">
      <span class="ed-badge">LINUX</span>
      <span class="ed-arrow">&rarr;</span>
    </div>
    <h3>嵌入式 Linux</h3>
    <p>交叉编译、U-Boot / Kernel / Rootfs、设备树（DTS）与字符设备驱动。</p>
    <div class="ed-tags"><span class="ed-tag">Kernel</span><span class="ed-tag">DTS</span></div>
  </a>
</div>

<!-- ====================================================================== -->
<div class="ed-sec-head">
  <div class="ed-sec-title">
    <span class="ed-sec-num">04</span>
    综合项目、排错与 Monorepo 工程
  </div>
  <span class="ed-sec-sub">文档站与固件源码、硬件资料、Python 上位机一体化管理</span>
</div>

<div class="ed-bento-grid">
  <a class="ed-bento-card ed-col-6 ed-theme-violet" href="03-project/">
    <div class="ed-card-top">
      <span class="ed-badge">PROJECT ARCHIVE</span>
      <span class="ed-arrow">&rarr;</span>
    </div>
    <h3>综合项目设计与复盘</h3>
    <p>记录完整软硬件系统的架构设计、PCB/接线方案、固件分层、通信协议、实测数据与复盘总结。</p>
    <div class="ed-tags">
      <span class="ed-tag">Architecture</span>
      <span class="ed-tag">Protocol</span>
      <span class="ed-tag">Test Data</span>
    </div>
  </a>

  <a class="ed-bento-card ed-col-6 ed-theme-rose" href="troubleshooting/">
    <div class="ed-card-top">
      <span class="ed-badge">DEBUG MANUAL</span>
      <span class="ed-arrow">&rarr;</span>
    </div>
    <h3>问题排查与踩坑日志</h3>
    <p>以标准化排错模板记录硬件异常、总线 NACK、HardFault、电平不匹配与工具链坑点，沉淀可检索经验。</p>
    <div class="ed-tags">
      <span class="ed-tag">HardFault</span>
      <span class="ed-tag">Waveform</span>
      <span class="ed-tag">Root Cause</span>
    </div>
  </a>

  <a class="ed-bento-card ed-col-4 ed-theme-emerald" href="https://github.com/mortal-dragon-king/embedded-development/tree/main/firmware" target="_blank" rel="noopener">
    <div class="ed-card-top">
      <span class="ed-badge">firmware/</span>
      <span class="ed-arrow">&#8599;</span>
    </div>
    <h3>单片机固件源码</h3>
    <p>按芯片系列（51 / STM32 / ESP32）、RTOS 与通用驱动分类管理工程代码。</p>
  </a>

  <a class="ed-bento-card ed-col-4 ed-theme-amber" href="https://github.com/mortal-dragon-king/embedded-development/tree/main/hardware" target="_blank" rel="noopener">
    <div class="ed-card-top">
      <span class="ed-badge">hardware/</span>
      <span class="ed-arrow">&#8599;</span>
    </div>
    <h3>硬件引脚与 BOM</h3>
    <p>开发板引脚分配表、电路仿真与原理图参考、接线注意事项与物料清单。</p>
  </a>

  <a class="ed-bento-card ed-col-4 ed-theme-indigo" href="https://github.com/mortal-dragon-king/embedded-development/tree/main/host_tools" target="_blank" rel="noopener">
    <div class="ed-card-top">
      <span class="ed-badge">host_tools/</span>
      <span class="ed-arrow">&#8599;</span>
    </div>
    <h3>Python 上位机与仿真</h3>
    <p>串口协议调试助手、实时波形绘制以及信号与系统（NumPy / SciPy）分析脚本。</p>
  </a>
</div>
