---
title: "Python基础 · 异常处理"
date: 2026-12-30
weight: 6
description: "异常与语法错误、常见内置异常、try/except/else/finally 结构、raise 与自定义异常、处理原则。"
tags:
  - "Python"
---

## 一、异常是什么

程序错误分两类：

| | 语法错误 SyntaxError | 异常 Exception |
| ---- | ---- | ---- |
| 时机 | **解析阶段**，代码根本没运行 | 运行期间遇到意外情况 |
| 例 | `if x = 1:`（少冒号/错符号） | `10 / 0` → `ZeroDivisionError` |
| 处理 | 只能改代码 | 可以捕获并恢复，程序继续 |

未捕获的异常会终止程序并打印**回溯（traceback）**——从出错点逐层向上列出调用链，读它时**先看最后一行的异常类型和消息，再往上找自己写的代码行**。

```python
try:
    number = int("abc")     # 抛出 ValueError
except ValueError:
    print("请输入整数")      # 执行这里，程序继续
# 输出: 请输入整数
```

---

## 二、常见内置异常

| 异常 | 触发场景 | 例 |
| ---- | ---- | ---- |
| `TypeError` | 类型不适用于该操作 | `1 + "2"` |
| `ValueError` | 类型对但值不合法 | `int("abc")` |
| `IndexError` | 序列下标越界 | `[1][5]` |
| `KeyError` | 字典无此键 | `{}["a"]` |
| `FileNotFoundError` | 以 r 模式打开不存在的文件 | `open("no.txt")` |
| `ZeroDivisionError` | 除零 | `1 / 0` |
| `AttributeError` | 对象没有该属性/方法 | `"".uppder()` |
| `StopIteration` | 迭代器取完还取 | `next(iter([]))` |
| `RecursionError` | 递归超深度 | 无出口递归 |
| `ImportError` | 导入失败 | 包没装 |

全部继承自 `BaseException`，日常捕获的都是 `Exception` 的子类。

---

## 三、try 结构全貌

```python
try:
    x = int(input("数字: "))
    result = 100 / x
except ValueError as e:          # 按类型捕获，as 拿到异常对象
    print(f"不是整数: {e}")
except ZeroDivisionError:
    print("不能为 0")
except (TypeError, OSError):     # 一个分支处理多种类型
    print("其他问题")
else:                          # 【只有没发生异常】才执行
    print(f"结果是 {result}")
finally:                       # 无论是否异常、是否 return 都执行
    print("收尾")
```

```mermaid
flowchart TD
    T[try 块执行] --> R{出异常?}
    R -->|否| EL[else 块] --> F[finally 块]
    R -->|是| M{与各 except<br/>类型匹配?}
    M -->|匹配| H[执行该分支] --> F
    M -->|都不匹配| U[异常向上层传播<br/>最终终止程序]
    F --> E[结束]
```

### 3.1 捕获细节

- `except Exception as e` 不带具体类型会捕获**几乎所有**异常——调试期可用，正式代码应尽量**捕获精确类型**。
- 裸 `except:` 连 `KeyboardInterrupt`（Ctrl+C）也吞掉，不应使用。
- `raise` 可在 except 分支内**原样重抛**；`e.args`、`str(e)` 取异常信息。
- 异常会沿调用栈向上传播：内层函数不处理，外层调用者接住——**在哪一层能恢复，就在哪一层捕获**。

### 3.2 主动抛出与自定义异常

```python
def set_score(score):
    if not 0 <= score <= 100:
        raise ValueError(f"分数必须在 0~100 之间，收到 {score}")

class AppError(Exception):         # 自定义异常 = 继承 Exception
    pass

def find_user(uid):
    if uid not in USERS:
        raise AppError(f"用户 {uid} 不存在")
```

`raise` 的意义：把"参数不合法"这类问题**立即、显式**地告知调用者，而不是带着坏值继续跑。

### 3.3 assert（调试断言）

```python
assert x > 0, "x 应为正数"     # 条件为假时抛 AssertionError（带消息）
```

用于标记"绝不该发生"的内部假设；`python -O` 运行时 assert 整体被跳过，因此**不能**用它做正式的业务校验或用户输入检查。

---

## 四、典型应用场景

### 4.1 把异常当控制流（EAFP 风格）

Python 惯例是"先做，失败了再处理"（Easier to Ask Forgiveness than Permission），而不是先小心翼翼检查：

```python
try:
    value = d[key]
except KeyError:
    value = default        # 等价于 d.get(key, default)
```

```python
while True:
    try:
        n = int(input("输入整数: "))
        break
    except ValueError:
        print("重来")       # 输入循环：出错就重试，程序不崩
```

### 4.2 with 与异常安全

```python
with open("a.txt", encoding="utf-8") as f:
    data = f.read()
    boom = 1 / 0           # 即使这里抛异常
# f 也已经被自动关闭
```

`with` 本质是 try/finally 的封装：**资源获取与释放成对出现，异常路径也不泄漏**。这正是它优于手动 `f.close()` 的原因。

### 4.3 处理原则

- 只捕获**预期能恢复**的异常，范围越精确越好；意料之外的错误应让它暴露出来。
- except 分支里不要只写 `pass` 静默吞掉——至少记录日志。
- 错误消息写清楚"什么值出了什么问题"，方便回溯定位。
- 一个函数若用异常报告失败，文档字符串里写明会抛哪些类型。
