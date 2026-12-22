---
title: "C语言基础 · 结构体与共用体"
date: 2026-12-22
weight: 6
description: "结构体定义与访问、结构体指针、typedef、内存对齐、共用体与枚举。"
tags:
  - "C语言"
---

## 一、为什么需要结构体

数组只能装**同类型**元素；描述一个"学生"需要姓名（字符数组）、年龄（int）、成绩（double）——这类**异构数据的打包**就是结构体（struct）的职责。

```c
struct Student {
    char name[20];
    int  age;
    double score;
};                          /* 定义以分号结尾；此处只是"类型"，不占内存 */
```

---

## 二、定义、初始化与成员访问

### 2.1 变量与初始化

```c
struct Student s1 = { "Tom", 18, 92.5 };       /* 按顺序初始化 */
struct Student s2 = { .age = 20 };              /* 指定成员初始化（C99），其余为 0 */
struct Student s3;                              /* 未初始化，内容是随机的 */
```

### 2.2 点运算符

```c
s1.age = 19;                     /* 读写成员 */
strcpy(s1.name, "Jerry");        /* 数组成员不能整体赋值，用拷贝函数 */
printf("%s %d %.1f\n", s1.name, s1.age, s1.score);
```

### 2.3 结构体数组

```c
struct Student cls[30];                       /* 30 个学生 */
for (int i = 0; i < 30; i++) scanf("%s", cls[i].name);

/* 典型操作：打擂台找最高分 */
int best = 0;
for (int i = 1; i < 30; i++)
    if (cls[i].score > cls[best].score) best = i;
```

### 2.4 typedef 起别名

```c
typedef struct Student { char name[20]; int age; } Stu;
Stu a;                          /* 之后不必再写 struct */

/* 匿名 + 别名是常见惯用形式 */
typedef struct { int x, y; } Point;
```

### 2.5 嵌套结构体

```c
struct Date { int year, month, day; };
struct Employee {
    char name[20];
    struct Date hire;           /* 成员是另一个结构体 */
};

struct Employee e = { "Li", { 2020, 6, 1 } };
e.hire.year = 2021;             /* 逐层用 . 访问 */
```

---

## 三、结构体指针

### 3.1 -> 运算符

```c
struct Student s = { "Tom", 18, 92.5 };
struct Student *p = &s;

p->age;          /* 等价于 (*p).age —— 箭头 = 解引用 + 取成员 */
```

访问方式对照：

| 持有的是 | 访问成员 |
| ---- | ---- |
| 变量 `s` | `s.age` |
| 指针 `p` | `p->age`（即 `(*p).age`） |

### 3.2 作函数参数——传指针

结构体作参数是**整体值拷贝**，大结构体开销明显，且函数内改动不影响原值。惯例是传指针：

```c
void show(const struct Student *p) { printf("%s %.1f\n", p->name, p->score); }
void bump(struct Student *p)       { p->score += 1; }     /* 能修改原对象 */

show(&s);          /* 只读场景加 const，兼得安全与效率 */
```

### 3.3 自引用结构（链表的雏形）

结构体里**不能嵌套自身**（大小无法确定），但可以包含**指向自身的指针**：

```c
struct Node {
    int data;
    struct Node *next;      /* 指向下一个节点，末尾节点 next 为 NULL */
};
```

这是链表、树等动态数据结构的基石（动态节点的创建见「指针与内存管理」的 malloc，结构运用见数据结构篇）。

---

## 四、内存布局与对齐

结构体成员在内存中**按声明顺序排列，但通常不是紧挨着**——编译器会插入填充字节（padding），把每个成员对齐到其大小（或编译器上限）的整数倍边界，以匹配 CPU 的访问粒度。

```c
struct A { char c; int i; char d; };   /* 不是 1+4+1=6 字节 */
/* 布局: c(1) + 填充(3) + i(4) + d(1) + 尾部填充(3) → sizeof = 12 */

struct B { int i; char c; char d; };   /* 调整声明顺序 */
/* 布局: i(4) + c(1) + d(1) + 填充(2) → sizeof = 8 */
```

要点：

- `sizeof(结构体)` ≥ 各成员大小之和；具体值依赖平台与编译器选项。
- **把成员按大小降序声明**通常能减少填充、压缩体积。
- 对齐是"空间换访问效率"的机制；需要紧凑布局时（如按字节读写数据）应逐字节处理而非直接依赖结构体内存映像。
- 位域 `int flag : 1;` 可按位压缩标志位，但位的排布顺序由实现定义，可移植性差。

---

## 五、共用体 union

### 5.1 定义与本质

共用体的所有成员**共享同一段内存**：整体大小 = 最大成员的大小；**同一时刻只有一个成员持有有效值**，写一个成员会覆盖其他成员。

```c
union Data {
    int i;
    float f;
    char c[4];
};
union Data d;
sizeof(d);          /* 4 —— 最大成员的大小 */

d.i = 65;
printf("%d %c\n", d.i, d.c[0]);   /* 65 A —— 同一块内存的两种解读 */
d.f = 3.14f;                       /* 此刻 d.i 的值已无意义 */
```

### 5.2 典型用途：带标签的变体

用一个结构体记录"类型"，union 按类型存放不同数据——手动实现"一变量多类型"：

```c
typedef struct {
    enum { T_INT, T_DOUBLE } tag;
    union { int i; double x; } val;
} Number;

Number n = { T_DOUBLE, .x = 2.5 };
if (n.tag == T_INT) printf("%d\n", n.val.i);
else                printf("%.2f\n", n.val.x);
```

使用纪律：**必须先由外部标志（tag）确定当前哪个成员有效，再读它**；读未写入的成员属于实现定义/未定义行为。

### 5.3 struct 与 union 对比

| | struct | union |
| ---- | ---- | ---- |
| 成员内存 | 各自独立，顺序排列 | 全部重叠在同一地址 |
| 大小 | ≥ 成员之和（含对齐填充） | = 最大成员（含对齐） |
| 同时有效 | 所有成员 | 仅最后写入的一个 |

---

## 六、枚举 enum

```c
enum Weekday { MON, TUE, WED, THU, FRI, SAT, SUN };  /* 值从 0 递增: MON=0 ... SUN=6 */
enum Status { OK = 1, ERR = -1, TIMEOUT = 100 };      /* 可显式指定 */

enum Weekday today = FRI;
switch (today) { case SAT: case SUN: rest(); break; default: work(); }
```

- 枚举本质是**一组有名字的整型常量**，提高可读性、便于编译期检查取值范围。
- 与 `#define` 常量相比：枚举值由编译器统一编号、成组声明、调试时可显示名字。
- 枚举常量不占运行内存；枚举变量的实际存储是 int。
