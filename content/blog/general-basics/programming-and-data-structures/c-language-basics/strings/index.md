---
title: "C语言基础 · 字符串"
date: 2026-12-22
weight: 5
description: "字符串与 \0 约定、多串存放、输入输出、string.h 常用函数及手动实现、sprintf/sscanf 与 strtok 切分、内存块函数、处理模式与综合示例。"
tags:
  - "C语言"
---

## 一、字符串的本质

### 1.1 以`'\0'`结尾的字符数组

C 语言没有专门的字符串类型：**字符串 = 内存中一段连续字符 + 末尾的 `'\0'`（ASCII 为 0）**。所有字符串操作都依赖这个结束标志。

```text
char s[] = "hi";

内存:  ['h'] ['i'] ['\0']
地址:   s[0]  s[1]  s[2]        strlen(s) = 2,  sizeof(s) = 3
```

- `'\0'` **不计入字符串长度**（`strlen` 数到它为止），但**占内存**（`sizeof` 会算上）。
- 字符串常量 `"hi"` 占 3 字节；字符常量 `'h'` 只占一个 int 值，二者完全不同。

### 1.2 两种存放方式的区别

```c
char a[] = "hello";      /* 数组：把字符串常量拷贝到栈上，可修改 a[0]='H'; */
char *p  = "hello";      /* 指针：指向只读区的字符串常量，p[0]='H' 是未定义行为 */
```

| | `char a[] = "..."` | `char *p = "..."` |
| ---- | ---- | ---- |
| 存储位置 | 数组自身空间（通常栈上） | 只读数据区，p 存其地址 |
| 能否修改内容 | 能 | 不能 |
| `sizeof` | 数组总字节数（含 `\0`） | 指针大小（4/8） |

### 1.3 初始化形式

```c
char s1[] = {'h', 'i', '\0'};   /* 逐个字符，必须自己加 \0 */
char s2[] = "hi";               /* 自动补 \0，推荐 */
char s3[10] = "hi";             /* 剩余空间全为 \0 */
char s4[] = "";                 /* 空串：只含一个 \0，strlen 为 0 */
```

未以 `\0` 结尾的字符数组**不是合法字符串**——对它用 `strlen`、`%s` 会越界读取直到偶然遇到 0。

### 1.4 存放多个字符串的两种方式

```c
char words1[4][20];                                        /* 定长矩阵：每行 20 字节 */
const char *words2[4] = {"red", "green", "blue", "yellow"};/* 指针表 */
```

| | `char a[M][N]` | `const char *p[M]` |
| ---- | ---- | ---- |
| 内存占用 | M×N 字节，短串浪费 | 指针 + 串本身，紧凑 |
| 可否改内容 | 每行可修改 | 串只读，指针可改指向 |
| 排序/交换字符串 | 需整行 strcpy 拷贝 | **只交换指针**，高效 |

```c
/* 指针表排序：交换的是指针，不是字符串本身 */
for (int i = 0; i < 3; i++)
    for (int j = 0; j < 3 - i; j++)
        if (strcmp(words2[j], words2[j + 1]) > 0) {
            const char *t = words2[j];
            words2[j] = words2[j + 1];
            words2[j + 1] = t;
        }
/* 结果: blue green red yellow */
```

---

## 二、字符串的输入输出

```c
char name[20];

printf("%s\n", name);           /* 输出：从首地址一直打印到 \0 */
puts(name);                     /* 输出并自动换行，比 printf("%s\n") 略快 */

scanf("%s", name);              /* 输入：遇空白(空格/Tab/回车)即停，数组名不加 & */
fgets(name, 20, stdin);         /* 输入整行（含空格），读到换行或 20-1 字节，自动补 \0 */
```

要点：

- `scanf("%s")` 不检查长度也不吃空格；需要**含空格的整行**用 `fgets`。
- `fgets` 会把行尾的 `'\n'` 也存进数组，常需手动去掉：`s[strcspn(s, "\n")] = '\0';`
- 老函数 `gets` 完全不检查缓冲区长度，任何情况下都不应使用。

**混用 `scanf` 与按行读取**是经典坑：`scanf` 读完数字后，回车残留的 `'\n'` 会被下一次 `fgets` 当成一整行读走：

```c
int n; char line[100];
scanf("%d", &n);          /* 输入 3 回车后，缓冲区还剩 '\n' */
getchar();                /* 先消费掉残留换行 */
fgets(line, 100, stdin);  /* 否则这里读到的是一个空行 */
```

---

## 三、string.h 常用函数

| 函数 | 原型（简化） | 功能 | 注意 |
| ---- | ---- | ---- | ---- |
| `strlen` | `size_t strlen(const char *s)` | 有效长度（不含 `\0`） | 每次调用都要遍历，循环条件里反复调用效率低 |
| `strcpy` | `char *strcpy(char *dst, const char *src)` | 连 `\0` 整体拷贝到 dst | **dst 空间必须足够**，无长度检查 |
| `strncpy` | `char *strncpy(char *dst, const char *src, n)` | 最多拷 n 个 | 截断时**可能不补 `\0`**，用完手动置尾 |
| `strcat` | `char *strcat(char *dst, const char *src)` | 追加到 dst 的 `\0` 处 | 同样不检查 dst 剩余空间 |
| `strcmp` | `int strcmp(const char *a, const char *b)` | 按字典序（逐字符比 ASCII）比较 | 返回 0 / 正 / 负，**不能用 `==` 比较字符串内容** |
| `strncmp` | `int strncmp(a, b, n)` | 只比较前 n 个字符 | 判前缀常用 |
| `strstr` | `char *strstr(const char *s, const char *sub)` | 找子串首次出现位置 | 找到返回该位置指针，否则 NULL |
| `strchr` | `char *strchr(const char *s, int c)` | 找字符首次出现位置 | 同样返回指针 / NULL |
| `strchr(s,'\0')` | — | 快速定位串尾（等价 s+strlen(s)） | 追加操作的惯用定位法 |

```c
char a[20] = "abc", b[] = "abd";
strcmp(a, b) < 0;        /* 真：'c'(99) < 'd'(100) */
strcmp("abc", "abc");    /* 0 —— 相等判据 */
strcmp("ABC", "abc") < 0;/* 大写整体排在小写前（ASCII 序，非"字母序"直觉） */

strstr("hello world", "world");   /* 指向 "world" 的指针 */
```

### 核心函数的手动实现（理解原理）

```c
size_t my_strlen(const char *s)
{
    size_t n = 0;
    while (s[n] != '\0') n++;     /* 数到结束标志为止 */
    return n;
}

char *my_strcpy(char *dst, const char *src)
{
    char *d = dst;
    while ((*dst++ = *src++) != '\0')  /* 先拷贝再判断，连 \0 一起复制 */
        ;
    return d;
}

int my_strcmp(const char *a, const char *b)
{
    while (*a && *a == *b) { a++; b++; }   /* 同步走到第一个不同处 */
    return *(const unsigned char *)a - *(const unsigned char *)b;
}
```

这些实现说明：**字符串函数的一切行为都建立在"以 `\0` 为界逐字符处理"之上**。

---

## 四、格式转换、切分与内存函数

### 4.1 sprintf / sscanf——字符串与格式化数据互转

```c
char buf[64];
sprintf(buf, "%s-v%d", "file", 3);        /* 变量 → 字符串: buf = "file-v3" */

int ver; char tag[16];
sscanf(buf, "%[^-]-v%d", tag, &ver);      /* 字符串 → 变量: tag="file", ver=3 */
```

- 格式符与 `printf/scanf` 完全同一套，只是目标/来源换成了字符串。
- `sscanf` 的 `%[字符集]` 扫描集读到指定字符为止（`%[^,]` = 读到逗号前），是解析分隔文本的核心工具。
- `snprintf(buf, sizeof(buf), ...)` 限定写入长度，应优先替代 `sprintf`。

### 4.2 strtok——按分隔符切分

```c
char s[] = "apple,pear,,grape";
for (char *tok = strtok(s, ","); tok != NULL; tok = strtok(NULL, ","))
    puts(tok);
/* 输出 apple / pear / grape —— 连续分隔符按一个算 */
```

要点：

- 第一次传字符串，之后传 `NULL` 继续切分同一字符串。
- strtok **原地修改原串**（把分隔符替换成 `\0`），必须传可修改的数组，不能传字符串常量。
- 连续分隔符被视为一个，解析不出空字段（`"a,,b"` 只得 2 个 token）。

### 4.3 内存块函数（同在 string.h）

| 函数 | 用途 |
| ---- | ---- |
| `memcmp(a, b, n)` | 按字节比较，返回第一个不同字节的差 |
| `memcpy(dst, src, n)` | 拷贝任意内存 n 字节（不像 strcpy 遇 `\0` 停） |
| `memmove(dst, src, n)` | 同上，但**源目的重叠时仍正确** |
| `memset(s, c, n)` | 按**字节**填充 |

```c
memset(arr, 0, n * sizeof(int));      /* int 数组清零——只有全 0 填充是安全的 */
memmove(a, a + 1, 4 * sizeof(int));   /* 整体左移一格：区域重叠，必须用 memmove */
```

注意：`memset(x, 1, ...)` 把每个 int 填成 `0x01010101` 而不是 1（因为按字节复制）；重叠区域用 `memcpy` 是未定义行为。

---

## 五、字符串处理的常见模式

### 5.1 遍历：两种惯用写法

```c
for (int i = 0; s[i] != '\0'; i++)   /* 下标式 */
for (const char *p = s; *p != '\0'; p++)   /* 指针式 */
```

### 5.2 统计与转换

```c
/* 统计元音、把小写转大写 */
int vowels = 0;
for (char *p = s; *p; p++) {              /* *p 非 0 即非 \0，可简写为条件 */
    if (strchr("aeiouAEIOU", *p)) vowels++;
    if (*p >= 'a' && *p <= 'z') *p -= 32; /* 大小写 ASCII 差 32 */
}
```

### 5.3 原地逆置（双指针）

```c
void reverse(char *s)
{
    char *i = s, *j = s + strlen(s) - 1;
    while (i < j) { char t = *i; *i++ = *j; *j-- = t; }
}
/* "hello" → "olleh" */
```

### 5.4 拼接的正确姿势

```c
char buf[64] = "file_";
strcat(buf, "2026");            /* 简单场景 */
/* 更可控的等价写法：定位串尾再拷贝 */
strcpy(buf + strlen(buf), "2026");
```

前提都是 `buf` 剩余空间足够——C 的字符串函数**不会替你检查长度**，容量责任在程序员。

---

## 六、综合示例：翻转句子中单词的顺序

目标：`"the sky is blue"` → `"blue is sky the"`（单词顺序颠倒、单词内字母保持原序）。

思路与数组轮转的三次翻转同源：**先整体翻转，再逐词翻回**：

```text
the sky is blue
整体翻转 →  eulb si yks eht
逐词翻回 →  blue is sky the
```

```c
static void rev(char *i, char *j)            /* 翻转 [i, j] 区间 */
{
    while (i < j) { char t = *i; *i++ = *j; *j-- = t; }
}

void reverse_words(char *s)
{
    char *end = s + strlen(s) - 1;
    rev(s, end);                             /* ① 整体翻转 */
    for (char *p = s; p <= end; ) {          /* ② 定位每个单词并翻回 */
        char *q = p;
        while (q <= end && *q != ' ') q++;   /* p..q-1 是一个单词 */
        rev(p, q - 1);
        p = q + 1;                           /* 跳过空格 */
    }
}
```

若串中可能有前导/尾随/连续空格，先做一遍**同向双指针原地清理**：

```c
void squeeze(char *s)                        /* 连续空格压成一个，去首尾 */
{
    char *w = s;                             /* 写指针 */
    for (char *r = s; *r; r++) {             /* 读指针 */
        if (*r != ' ') *w++ = *r;
        else if (w != s && *(w - 1) != ' ') *w++ = ' ';  /* 只保留一个空格 */
    }
    if (w != s && *(w - 1) == ' ') w--;      /* 去尾随空格 */
    *w = '\0';
}
```
