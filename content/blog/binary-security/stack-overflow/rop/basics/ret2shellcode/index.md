---
title: "ret2shellcode"
date: 2026-12-17
draft: false
description: "栈可执行时，将 shellcode 注入缓冲区并覆盖返回地址劫持控制流。"
categories: ["Pwn"]
tags: ["栈溢出", "ROP", "ret2shellcode", "pwntools"]
series: ["How2pwn"]
weight: 20
---

# 定义
# 原理：
- 由于栈可执行，攻击者可以将`shellcode`直接注入栈上的缓冲区，然后覆盖函数的返回地址，使其指向缓冲区的起始位置，从而劫持控制流执行`shellcode`。
# 适用条件：
- `NX`和`Canary`均关闭，且程序泄露了缓冲区地址或者`PIE`关闭导致地址固定。
# 操作流程：
1. 确认程序满足`ret2shellcode`适用条件；
2. 计算返回地址偏移量（`offset = Buffer + saved_rbp`）；
3. 接收程序打印的缓冲区地址 ；
4. 构造`payload`：`payload = padding + ret_addr + shellcode`；
5. 发送`payload`，获取`shell`。
# `shellcode`生成：
```python
from pwn import * 
context.arch = 'amd64' # 指定架构 
print(shellcraft.sh())  # 生成并打印shellcode的汇编代码 
print(asm(shellcraft.sh()))# 将写好的shellcode转换为机器能读懂的字节码
```
