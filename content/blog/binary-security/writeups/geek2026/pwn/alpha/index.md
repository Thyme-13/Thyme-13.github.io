---
title: "Alpha#"
date: 2026-12-20
weight: 6
tags:
  - "Geek2026"
  - "Pwn"
  - "week2"
  - "中等"
  - "越界写"
link: https://www.ctfplus.cn/problem-detail/2130585384516587520/description?problemBankId=2130585360722300928
---
1. 使用`DIE`打开文件，可知其架构为`AMD64`；
2. 使用`checksec`检查保护，可知`NX`和`PIE`打开，`RELRO`部分开启，无`Stack Canary`；
	<img src="img-01.png" alt="" loading="lazy">
3. 使用`IDA`静态分析：
	1. 首先打印提示语和初始化棋盘；
	2. 随后进入下棋部分；
	3. 胜方判断：`status(rbp - 0x01) == player('X')`，则打开`flag.txt`文件并输出；
4. 漏洞分析：
	1. 预期目标为：将`status`变量的值篡改为`X`；
	2. 仅有一个缓冲区作为`flag_buf`，无法溢出；
	3. 未找到格式化字符串漏洞；
	4. 在查看`board`位置时发现数组`board`（`0x004068`~`0x004070`）与字符变量`computer`（`0x004051`）位置相近，考虑通过数组`board`越界写篡改`computer`的值（`playerMove`函数会向`board[idx]`位置写入`X`）；
		<img src="img-02.png" alt="" loading="lazy">
		<img src="img-03.png" alt="" loading="lazy">
5. 漏洞利用：
	1. 计算偏移：`0x004051 - 0x004068 = -23`；
	2. 目标：利用`board[idx] = player`语句向`idx = -23`位置写入`X`字符；
	3. 行列计算：`idx = 3*(row-1) + col - 1`，令`idx = -23`，解得`row = -6, col = -1`或`row = -5, col = -4`或`row = -7, col = 2`等等；
	4. 操作：在第一次落子时输入以上任意一组数据，而后电脑落子均为`X`，正常走完后两步即可。
		<img src="img-04.png" alt="" loading="lazy">
6. 拿到`flag：SYC{55c6cab5-4ce1-4367-8ac6-b6d3bd9b6c80}`。