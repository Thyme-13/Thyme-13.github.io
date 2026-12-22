---
title: "C语言基础 · 文件操作"
date: 2026-12-22
weight: 7
description: "FILE 流概念、打开关闭与访问模式、freopen 流重定向、字符/行/格式化/块四种读写方式、文件定位与结束判断。"
tags:
  - "C语言"
---

## 一、流与 FILE 指针

C 语言通过**标准 I/O 库（stdio.h）的"流（stream）"抽象**操作文件：程序不直接和磁盘打交道，而是读写一个带缓冲的逻辑流。

```c
FILE *fp;        /* 所有文件操作都围绕这个"文件指针"进行 */
```

```mermaid
flowchart LR
    P[程序] -->|fprintf 等写函数| B[输出缓冲区] --> D[磁盘文件]
    D --> I[输入缓冲区] -->|fscanf 等读函数| P
```

- 程序启动时系统已自动打开三条流：`stdin`（键盘）、`stdout`（屏幕）、`stderr`（错误）。`printf` 本质是 `fprintf(stdout, ...)`。
- 缓冲区满、遇到换行（行缓冲）或 `fflush`/关闭时才真正落盘——**程序异常退出可能丢失未刷新的数据**，用完必须关闭。

---

## 二、打开与关闭

```c
FILE *fopen(const char *path, const char *mode);   /* 失败返回 NULL */
int   fclose(FILE *fp);                            /* 刷新缓冲并释放，成功返回 0 */
```

### 2.1 访问模式

| 模式 | 含义 | 文件不存在 | 原内容 |
| ---- | ---- | ---- | ---- |
| `"r"` | 只读 | **打开失败** | 保留 |
| `"w"` | 只写 | 创建 | **清空** |
| `"a"` | 追加写 | 创建 | 保留，写只发生在末尾 |
| `"r+"` | 读写 | 失败 | 保留 |
| `"w+"` | 读写（先清空） | 创建 | 清空 |
| `"a+"` | 读 + 追加 | 创建 | 保留 |

加 `b` 为二进制模式（`"rb"`、`"wb"`……）；加 `t` 显式声明文本模式（默认）。Windows 下文本模式会做换行符 `\n` ↔ `\r\n` 转换，二进制模式则**逐字节原样读写**。

```c
FILE *fp = fopen("data.txt", "r");
if (fp == NULL) { perror("打开 data.txt 失败"); return 1; }   /* 必须检查 */
/* ... 使用 ... */
fclose(fp);
```

### 2.2 读写位置

每个流维护一个"当前位置"：打开时 r/r+/w+/a 位于开头（a/a+ 的写始终在末尾）；每读/写若干字节，位置相应前移。**顺序读写因此自然衔接，无需手动定位**。

### 2.3 freopen——重定向已有流

```c
FILE *freopen(const char *path, const char *mode, FILE *stream);

freopen("in.txt",  "r", stdin);    /* 此后 scanf/getchar 读的是 in.txt */
freopen("out.txt", "w", stdout);   /* 此后 printf/puts 写的是 out.txt */
```

| | fopen | freopen |
| ---- | ---- | ---- |
| 作用对象 | 打开一个**新**文件，返回其 FILE* | 把**已存在的流**（stdin/stdout 等）改绑到另一个文件 |
| 对已有代码的影响 | 后续须改用返回的指针读写 | 读写代码一行都不用改，只是数据来源/去向换了 |

要点：

- 返回被重定向的流指针（失败返回 NULL）。
- 典型场景：本地调试时把题目/测试数据文件接到 `stdin`、把运行结果写入日志文件——原有 `scanf/printf` 逻辑原样复用。
- 重定向到文件后缓冲规则不变，仍需 `fclose`（或 `fflush`）保证落盘。

---

## 三、文本文件的四种读写粒度

### 3.1 字符级：fgetc / fputc

```c
int ch;                              /* 必须用 int：要能容纳 EOF */
while ((ch = fgetc(fp)) != EOF)      /* 逐字符读到文件尾 */
    fputc(ch, stdout);               /* 原样输出到屏幕 */
```

### 3.2 行级：fgets / fputs

```c
char line[256];
while (fgets(line, sizeof(line), fp) != NULL)   /* 读到换行或 255 字节，保留 \n */
    fputs(line, stdout);                         /* 不再自动加换行 */
```

`fgets` 返回 NULL 表示读到结尾或出错——这是**安全的按行读取惯用法**。

### 3.3 格式化：fprintf / fscanf

与 `printf/scanf` 几乎相同，只是第一个参数换成 FILE 指针：

```c
fprintf(fp, "%s %d %.1f\n", name, age, score);  /* 按文本格式写出 */

char n[20]; int a; double s;
while (fscanf(fp, "%s %d %lf", n, &a, &s) == 3)  /* 返回值=成功匹配项数 */
    printf("%s\n", n);
```

### 3.4 块级：fread / fwrite（二进制）

按"记录 × 大小"整块读写，不经格式转换，效率最高，是读写结构体数据的标准方式：

```c
size_t fread(void *buf, size_t size, size_t count, FILE *fp);
size_t fwrite(const void *buf, size_t size, size_t count, FILE *fp);
/* 返回实际完成的块数，用它判断是否读满 */

struct Student { char name[20]; int age; double score; };

/* 写 30 条记录 */
fwrite(cls, sizeof(struct Student), 30, fp);

/* 读一条；返回值 < 1 说明到达文件尾 */
struct Student s;
while (fread(&s, sizeof(s), 1, fp) == 1)
    printf("%s %.1f\n", s.name, s.score);
```

文本 vs 二进制选择：给人看/跨语言交换用文本（fprintf/fscanf）；程序自身保存大量结构化数据用二进制（fwrite/fread，体积小、速度快、无解析开销，但不透明、跨平台受对齐/字节序影响）。

---

## 四、定位：fseek / ftell / rewind

```c
int   fseek(FILE *fp, long offset, int origin);  /* 移动读写位置 */
long  ftell(FILE *fp);                           /* 当前位置距文件头的字节数 */
void  rewind(FILE *fp);                          /* 等价 fseek(fp, 0, SEEK_SET) */
```

`origin` 取 `SEEK_SET`（文件头）、`SEEK_CUR`（当前位置）、`SEEK_END`（文件尾）。

```c
/* 惯用法：求文件长度 */
fseek(fp, 0, SEEK_END);
long size = ftell(fp);
rewind(fp);                       /* 别忘了复位再继续读 */

/* 随机访问第 n 条定长记录 */
fseek(fp, n * sizeof(struct Student), SEEK_SET);
fread(&s, sizeof(s), 1, fp);
```

注意：`fseek` 的字节偏移在**二进制流**中含义精确；文本流中应只使用 `ftell` 返回过的值或 0 作为偏移。

---

## 五、结束与错误判断

| 手段 | 说明 |
| ---- | ---- |
| 返回值判断 | `fgetc` 返回 `EOF`、`fgets/fscanf` 返回 NULL/不足项数、`fread` 返回短块数——**首选方式** |
| `feof(fp)` | 已尝试读过文件尾之后为真；单独在循环条件里用 `while(!feof(fp))` 易多读一次 |
| `ferror(fp)` | 流上发生过 I/O 错误为真，用于区分"读完"还是"出错" |
| `perror("前缀")` | 按 errno 打印系统错误说明，常用于 fopen 失败分支 |

```c
while (fgets(line, sizeof(line), fp)) {
    /* 处理一行 */
}
if (ferror(fp)) puts("读取发生错误");   /* 循环退出后补一次判定 */
```

---

## 六、综合示例：二进制文件复制

```c
FILE *src = fopen("a.bin", "rb");
FILE *dst = fopen("b.bin", "wb");
if (!src || !dst) { perror("fopen"); return 1; }

char buf[4096];                        /* 分块搬运，避免整文件载入内存 */
size_t n;
while ((n = fread(buf, 1, sizeof(buf), src)) > 0)
    fwrite(buf, 1, n, dst);            /* 读多少写多少 */

fclose(src);
fclose(dst);
/* a.bin 与 b.bin 逐字节相同 */
```

流程小结：

```mermaid
flowchart LR
    A[fopen 打开源与目标] --> B{都成功?}
    B -->|否| E[perror 报错退出]
    B -->|是| C[循环 fread 到缓冲区]
    C --> D{读到字节数 > 0?}
    D -->|是| F[fwrite 同字节数到目标] --> C
    D -->|否| G[fclose 双双关闭]
```
