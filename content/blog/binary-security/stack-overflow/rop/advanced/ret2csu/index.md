---
title: "ret2csu"
date: 2026-12-17
draft: false
description: "利用 __libc_csu_init 的两段 gadget 间接设置寄存器并调用函数。"
categories: ["Pwn"]
tags: ["栈溢出", "ROP", "ret2csu"]
series: ["How2pwn"]
weight: 10
---

# 定义：
- `__libc_csu_init`是`x86_64`老式`GCC/glibc`构建中常见的启动函数，负责调用`.init_array`中的初始化函数，该函数结尾存在一段循环指令：
	```asm
	loop:
		mov rdx, r13 
		mov rsi, r14 
		mov edi, r15d
		call qword ptr [r12+rbx*8] # 调用目标
		add rbx, 1
		cmp rbx, rbp # 控制调用次数（rbx==rbp 时退出）
		jne loop
	```
	利用这段指令可以间接写入`rdx/rsi/rdi`，再间接调用一个函数指针。
- 此外还可以利用另一段指令：
	```asm
	pop rbx
	pop rbp
	pop r12
	pop r13
	pop r14
	pop r15
	retn
	```
	来控制`rbx/rbp/r12/r13/r14/r15`寄存器的值。
注：新工具链可能没有`__libc_csu_init`
# 目的：
- 在程序未提供`pop rdx/rsi/rdi; ret`时仍能调用`write/read/system`等函数。
# 适用条件：
1. `x86_64`程序，动态链接；
2. 存在栈溢出，能控制`RIP`并有足够栈空间；
3. 存在`__libc_csu_init`或等价`gadget`；
4. 目标函数已导入，存在可读的`GOT`表项；
5. `gadget/GOT`地址已知；
6. 能设置`rbx=0, rbp=1`。
# 利用流程：
### 1. 设置寄存器：
```asm
pop rbx
pop rbp
pop r12
pop r13
pop r14
pop r15
retn
```
### 2. 移动参数并调用+栈清理：
```asm
loop:
	mov rdx, r13 
	mov rsi, r14 
	mov edi, r15d
	call qword ptr [r12+rbx*8]
	add rbx, 1
	cmp rbx, rbp
	jnz loop

add rsp, 8
pop rbx
pop rbp
pop r12
pop r13
pop r14
pop r15
retn
```
### 参数对应关系：

| 参数                  | 寄存器            |
| ------------------- | -------------- |
| `rdi`               | `r15d`（低`32`位） |
| `rsi`               | `r14`          |
| `rdx`               | `r13`          |
| 函数指针表（如`write_got`） | `r12`          |
| 指针表索引               | `rbx`          |
| 循环控制                | `rbp`          |
# 栈布局：
```text
# write(1, write_got, 8)实现：

gadget_a（设置寄存器）
0x0       # rbx
0x1       # rbp
write_got # r12
0x8       # r13
write_got # r14
0x1       # r15d

gadget_b（移动参数并调用+栈清理）
padding   # add rsp, 8
0x0       # rbx
0x0       # rbp
0x0       # r12
0x0       # r13
0x0       # r14
0x0       # r15
ret_addr  # ret
```
