{{- /*
  基础模板。新建文章时 `hugo new binary-security/pwn/xxx/index.md` 会自动带上这些字段。
*/ -}}
---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date }}
draft: true
description: ""
categories: []
tags: []
series: []
---

一句话说明这篇要解决什么问题。

## 背景

## 过程

## 结论
