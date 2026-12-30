---
title: "Python基础 · 模块与包"
date: 2026-12-30
weight: 3
description: "模块与包、两种 import 方式、__name__ 脚本入口、标准库与第三方库、正则 re 与 random/math/datetime/itertools 等常用库、pwntools 交互模板。"
tags:
  - "Python"
---

## 一、模块与包

- **模块（module）**：一个 `.py` 文件就是一个模块，里面的函数、类、变量可被其他程序导入复用。如 `utils.py` 可写若干工具函数，别处 `import utils` 使用。
- **包（package）**：组织相关模块和子包的目录，普通包通常含一个 `__init__.py`。导入用点号分层：`import a.b.c`。

---

## 二、两种导入方式

```python
import math
math.sqrt(9)                 # 3.0 —— 引入模块名，使用时带命名空间前缀

from math import sqrt
sqrt(9)                      # 3.0 —— 把 sqrt 这个名字直接引入当前作用域

import math as m             # 别名
from math import *           # 全部引入 —— 污染命名空间，不应使用
```

| | `import math` | `from math import sqrt` |
| ---- | ---- | ---- |
| 进入当前作用域的名字 | `math` | `sqrt` |
| 调用写法 | `math.sqrt(9)` | `sqrt(9)` |
| 名字来源是否清晰 | 前缀标明出处 | 看不出来自哪个模块，可能与本地名字冲突 |

---

## 三、if __name__ == "__main__"

每个模块都有内置变量 `__name__`：**直接运行**该文件时它是 `"__main__"`；被**当作模块导入**时它是模块名。利用这一点让同一文件"既能当脚本跑，又能当模块被导入"：

```python
def add(a, b):
    return a + b

if __name__ == "__main__":          # 只有 python 直接运行本文件才执行
    print(add(2, 3))                # 被别的文件 import 时不会自动跑
```

入口代码、演示/自测代码放这个块里，库函数定义放块外。

---

## 四、标准库与第三方库

| | 标准库 | 第三方库 |
| ---- | ---- | ---- |
| 来源 | 随 Python 一起安装 | 社区/厂商发布，需另行安装 |
| 例 | `math` `json` `os` `random` `collections` | `requests` `numpy` `pandas` |
| 使用 | 直接 `import` | 先 `pip install 包名` 再 import |

`import xxx` 报 **ModuleNotFoundError** 只有两种常见原因：这个包没装（第三方库最常见），或名字/文件路径写错（如自己的 `utils.py` 不在运行目录下）。

---

## 五、正则表达式 re

### 5.1 核心 API

```python
import re
re.search(r"\d+", "abc123def")        # 找第一个匹配 → Match 对象；无匹配返回 None
re.search(r"\d+", "abc").group()      # '123'
re.findall(r"\d+", "a1b22c333")       # 所有匹配 → ['1', '22', '333']
re.sub(r"\s+", " ", "a   b  c")       # 替换 → 'a b c'
re.split(r"[,;，；]", "a,b；c")        # 按多种分隔符切分 → ['a', 'b', 'c']
re.fullmatch(r"1\d{10}", "13800138000")   # 整串完全匹配
re.finditer(r"\d+", "a1b2")           # 迭代所有 Match（带位置）
```

### 5.2 常用元字符

| 写法 | 含义 | 写法 | 含义 |
| ---- | ---- | ---- | ---- |
| `\d` 数字 | `\D` 非数字 | `\w` 字母数字下划线 | `\W` 非 |
| `\s` 空白 | `\S` 非空白 | `.` 除换行外任意字符 | |
| `[abc]` 集合内任一 | `[^abc]` 排除 | `a|b` 二选一 | `(ab)` 分组 |
| `*` 0 次+ | `+` 1 次+ | `?` 0 或 1 次 | `{2,3}` 次数范围 |
| `^` 串/行首 | `$` 串/行尾 | | |

### 5.3 捕获组与 Match 对象

```python
m = re.search(r"(\w+)@(\w+)\.com", "mail: tom@x.com")
m.group(0)              # 'tom@x.com' 整体
m.group(1), m.group(2)  # 'tom', 'x' —— 两个捕获组
m[1]                    # group(1) 的简写
m.start(1), m.end(1)    # 组 1 的位置
```

### 5.4 三条使用习惯

- 模式一律写**原始字符串** `r"..."`，否则 `\d` `\.` 会与 Python 字符串转义互相干扰。
- **贪婪与懒惰**：`.*` 尽量多吃，`.*?` 尽量少吃——`re.findall(r"<(.*)>", "<a><b>")` 得 `'a><b'`（错），应写 `<([^>]*)>` 或 `<(.+?)>`。
- 同一模式反复使用时 `pat = re.compile(r"...")` 先编译，`pat.search(...)` 调用更快也更清晰。

---

## 六、其他常用标准库

### 6.1 random——随机

```python
import random
random.randint(1, 6)          # [1,6] 随机整数（两端都含）
random.random()               # [0,1) 浮点
random.choice(["a","b","c"])  # 随机取一个
random.sample(range(100), 5)  # 不放回抽 5 个
random.shuffle(lst)           # 原地打乱（返回 None）
random.seed(42)               # 固定种子 → 结果可复现
```

需要密码学强度的随机（token、验证码）用 `secrets` 模块而非 random。

### 6.2 math——数学

```python
import math
math.sqrt(2)                  # 1.4142...
math.floor(2.7), math.ceil(2.1)   # 2, 3
math.pi, math.e               # 常量
math.log(8, 2)                # 3.0
math.factorial(5)             # 120
math.isclose(0.1 + 0.2, 0.3)  # True —— 浮点比较的正确姿势
```

### 6.3 datetime——日期时间

```python
from datetime import datetime, timedelta
now = datetime.now()
now.strftime("%Y-%m-%d %H:%M")            # 对象 → 字符串 '2026-12-30 10:30'
datetime.strptime("2026-12-30", "%Y-%m-%d")  # 字符串 → 对象
now + timedelta(days=7)                    # 日期加减
(b - a).days                               # 两时间之差 → timedelta，取天数
```

### 6.4 itertools——迭代器工具

```python
from itertools import product, combinations, permutations, chain
list(combinations([1, 2, 3], 2))   # 组合 (1,2)(1,3)(2,3)
list(permutations([1, 2], 2))      # 排列 (1,2)(2,1)
list(product("ab", "12"))          # 笛卡尔积 ('a','1'),('a','2'),('b','1'),('b','2')
list(chain([1, 2], [3, 4]))        # 首尾拼接多个序列
```

### 6.5 os / sys / glob

```python
import os, sys, glob
os.getcwd()                        # 当前目录
os.environ.get("PATH")             # 环境变量
sys.argv                           # 命令行参数列表（argv[0] 是脚本名）
sys.exit(1)                        # 以状态码 1 退出
glob.glob("data/*.csv")            # 通配符收集文件路径列表
```

路径操作优先用 `pathlib.Path`（见文件操作篇）；`os.path` 系列读旧代码时会遇到。

### 6.6 怎么查一个库

- 官方文档 docs.python.org/3/library/ —— 标准库总索引按主题分类；
- 交互环境里 `help(模块)` 看文档、`dir(模块)` 看可用名字；
- 第三方库看 PyPI 页面和项目的 README。

---

## 七、pwntools

安装 `pip install pwntools`（主战场在 Linux，Windows 建议 WSL）；一行 `from pwn import *` 导入全部常用函数。官方文档 docs.pwntools.com。

### 7.1 全局设置

```python
from pwn import *
context(arch='amd64', os='linux', log_level='debug')   # 目标架构 / 系统 / 详细日志
```

### 7.2 连接与收发交互

```python
p = process("./pwn")              # 启动本地进程
r = remote("1.2.3.4", 9999)       # 连远程
l = listen(1234)                  # 本地监听等连入

p.recv()                  # 收一段（超时后返回已有数据）
p.recvline()              # 收一行
p.recvuntil(b"Choice:")   # 收到指定标记为止
p.recvall(timeout=2)      # 收到结束
p.send(b"a")              # 发原始字节
p.sendline(b"1")          # 发一行（自动带 \n）
p.sendafter(b"Name:", name)   # 收到标记后再发
p.interactive()           # 拿到 shell 后切人工交互
```

收发的数据都是 **bytes**：字符串要 `b"..."` 或 `.encode()`，收到文本用 `.decode()` / `p.recvv()` 自行处理。

### 7.3 打包与 pattern 字符串

```python
p64(0x401234)             # 整数 → 8 字节小端（p32 / u32 / u64 同理）
u64(p.recv(8))            # 泄露的 8 字节 → 整数
flat(b"A"*8, p64(0x401234), b"C"*8)    # 多段拼接成 payload

cyclic(100)               # 生成 de Bruijn 序列找溢出偏移
cyclic_find(0x61616171)   # 崩溃时 RIP 的值 → 偏移量
```

### 7.4 ELF / libc 分析

```python
elf = ELF("./pwn")
elf.symbols["main"]           # 符号地址（elf.sym 同）
elf.got["puts"]               # GOT 表项地址
elf.plt["puts"]               # PLT 入口
next(elf.search(asm("pop rdi; ret")))    # 找 gadget 地址

libc = ELF("./libc.so.6")
libc.symbols["system"]
next(libc.search(b"/bin/sh"))
```

### 7.5 ROP 与汇编

```python
rop = ROP(elf)
rop.call(elf.plt["puts"], (1, elf.got["puts"], 8))   # 按调用约定自动补 gadget
print(rop.dump())                                     # 查看链内容
payload = flat(b"A"*offset, rop.chain())              # 拼上溢出前缀

asm("xor edi, edi; ret")      # 汇编成字节
disasm(b"\xc3")               # 反汇编
```

### 7.6 调试辅助

```python
gdb.attach(p, gdbscript="b main")   # 起 gdb 附加到目标
pause()                             # 卡住等回车，留出 attach 时间
success("leak: %#x" % addr)         # 彩色成功输出
```

### 7.7 远程交互题模板

```python
from pwn import *
context(arch='amd64', os='linux', log_level='debug')

elf = ELF("./pwn")
p   = remote("host", 1234)          # 本地调试换 process("./pwn")

p.recvuntil(b"overflow:")
payload = flat(cyclic(40), p64(elf.sym.win))
p.sendline(payload)

p.interactive()
```
