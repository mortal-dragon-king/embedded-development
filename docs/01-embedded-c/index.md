# 嵌入式 C 核心专题

本板块用于沉淀嵌入式 C 语言底层知识、内存与寄存器模型以及常用固件设计模式。新增笔记可直接放入 `docs/01-embedded-c/` 目录。

## 笔记索引

| 编号 | 专题名称 | 关键词 | 文档链接 |
| :---: | :--- | :--- | :--- |
| `01` | *待添加* | 位操作、寄存器映射、`stdint.h` | — |
| `02` | *待添加* | `volatile`、`const`、`static`、编译器优化 | — |
| `03` | *待添加* | 指针、内存布局、结构体对齐 | — |
| `04` | *待添加* | 环形缓冲区（Ring Buffer）、有限状态机（FSM） | — |

## 代码块样式示例

```c
#include <stdint.h>

#define BIT(n)                  (1UL << (n))
#define SET_BITS(reg, mask)     ((reg) |= (mask))
#define CLEAR_BITS(reg, mask)   ((reg) &= ~(mask))
#define TOGGLE_BITS(reg, mask)  ((reg) ^= (mask))
#define READ_BITS(reg, mask)    ((reg) & (mask))
```

!!! tip "新增笔记提示"
    在 `docs/01-embedded-c/` 下创建例如 `bitwise-and-registers.md` 后，在 `mkdocs.yml` 的 `嵌入式 C` 导航项下注册该路径即可显示在左侧目录。
