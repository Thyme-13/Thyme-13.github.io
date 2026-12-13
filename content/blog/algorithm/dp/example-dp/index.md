---
title: "示例 · 线性 DP 的状态设计"
date: 2026-12-08
description: "示例文章：以一道区间型题目为例，演示如何从暴力枚举推到 O(n) 的状态定义。"
categories: ["Algorithm"]
tags: ["动态规划", "CSP-J"]
---

> 示例文章，用于预览数学、列表与代码块的排版，可以直接删掉。

## 题目抽象

给定长度为 `n` 的序列，求不相邻元素之和的最大值。

## 从暴力开始

最直白的想法是枚举每个元素选或不选，复杂度 `O(2^n)`。剪掉无效枚举后可以发现，每个位置只关心「前一个位置有没有选」。

## 定义状态

设 `f[i][0/1]` 表示前 `i` 个元素、第 `i` 个选或不选时的最大值：

- `f[i][0] = max(f[i-1][0], f[i-1][1])`
- `f[i][1] = f[i-1][0] + a[i]`

```cpp
long long f[N][2];
f[1][0] = 0;
f[1][1] = a[1];
for (int i = 2; i <= n; ++i) {
    f[i][0] = max(f[i - 1][0], f[i - 1][1]);
    f[i][1] = f[i - 1][0] + a[i];
}
cout << max(f[n][0], f[n][1]) << endl;
```

## 滚掉一维

`f[i]` 只依赖 `f[i-1]`，所以两个变量就够：

```cpp
long long not_pick = 0, pick = a[1];
for (int i = 2; i <= n; ++i) {
    long long next_not_pick = max(not_pick, pick);
    long long next_pick     = not_pick + a[i];
    not_pick = next_not_pick;
    pick     = next_pick;
}
```

## 结论

写 DP 的顺序应该是：**先暴力 → 找冗余 → 定状态 → 压空间**。跳过第一步，通常会写出一个自己都解释不清的转移方程。
