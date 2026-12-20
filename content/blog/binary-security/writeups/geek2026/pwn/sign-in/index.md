---
title: "Sign In"
date: 2026-12-20
weight: 1
tags:
  - "Geek2026"
  - "Pwn"
  - "week1"
  - "入门"
  - "模拟"
link: https://www.ctfplus.cn/problem-detail/2130585365176651776/description?problemBankId=2130585360722300928
---

1. 使用`IDA`静态分析，可知该程序设置有三轮挑战，第一轮10道四则运算题，每题限时`3s`，第二轮10道字符串题，包括凯撒加密、大小写互换、字符串逆序，每题限时`2s`，第三轮合二为一，每题限时`1s`；
	<img src="img-01.png" alt="" loading="lazy">
2. 编写`exp`：
	```python
	from pwn import *  
	  
	context.arch = "amd64"  
	context.log_level = "debug"  
	context.os = "linux"  
	  
	# io = process("./chall")  
	io = remote("nc1.ctfplus.cn", 25314)  
	  
	for i in range(40):  
	    io.recvuntil(b'0] ')  
	    question = io.recvuntil(b':', drop=True).strip()  
	    q_list = question.split()  
	    if q_list[0].decode('utf-8') == 'Caesar':  
	        ans = ""  
	        offset = int(q_list[2])  
	        string = str(q_list[4].decode('utf-8')).strip("'")  
	        for ch in string:  
	            if 'a' <= ch <= 'z':  
	                ans += chr((ord(ch) - 97 + offset) % 26 + 97)  
	            elif 'A' <= ch <= 'Z':  
	                ans += chr((ord(ch) - 65 + offset) % 26 + 65)  
	            else:  
	                ans += ch  
	        io.sendline(str(ans).encode())  
	    elif q_list[0].decode('utf-8') == 'Swap':  
	        ans = ""  
	        string = str(q_list[4].decode('utf-8')).strip("'")  
	        for ch in string:  
	            if 'a' <= ch <= 'z':  
	                ans += chr(ord(ch) - 32)  
	            elif 'A' <= ch <= 'Z':  
	                ans += chr(ord(ch) + 32)  
	            else:  
	                ans += ch  
	        io.sendline(ans.encode())  
	    elif q_list[0].decode('utf-8') == 'Reverse':  
	        string = str(q_list[3].decode('utf-8')).strip("'")  
	        ans = string[::-1]  
	        io.sendline(str(ans).encode())  
	    elif q_list[0].decode('utf-8') == 'Calculate':  
	        a = int(q_list[1])  
	        b = int(q_list[3])  
	        operator = q_list[2].decode('utf-8')  
	        if operator == '+':  
	            ans = a + b  
	        elif operator == '-':  
	            ans = a - b  
	        elif operator == '*':  
	            ans = a * b  
	        else:  
	            ans = a / b  
	        io.sendline(str(ans).encode())  
	  
	io.interactive()
	```
3. 运行`exp`，得到`flag`。
	<img src="img-02.png" alt="" loading="lazy">