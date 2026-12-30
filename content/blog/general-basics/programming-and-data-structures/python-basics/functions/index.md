---
title: "Python基础 · 函数"
date: 2026-12-30
weight: 4
description: "自定义函数的定义与参数体系、返回值、作用域、lambda 与高阶函数，以及常用内置函数分类速览。"
tags:
  - "Python"
---

## 一、定义与调用

```python
def add(a, b):
    """返回两数之和（docstring：说明用途，help(add) 可见）"""
    return a + b

add(2, 3)              # 5
```

- `def` 行以冒号结束，函数体缩进；**代码执行到 def 才定义出这个函数**，故调用必须在定义之后。
- `return` 结束函数并交回结果；走到函数尾没有 return 时返回 `None`。
- `return` 与 `print` 的区别：print 只是显示给人看，return 的值才能被调用者继续计算。

### 1.1 返回多个值

```python
def get_bounds():
    return 1, 10          # 其实是打包成元组 (1, 10)

low, high = get_bounds()  # 调用处解包
```

"多返回值"本质是返回一个元组，靠解包拆开。

---

## 二、参数体系

### 2.1 位置参数与关键字参数

```python
def greet(name, greeting="你好"):
    print(f"{greeting}, {name}")

greet("小林")                  # 位置传参
greet(name="小林", greeting="hi")   # 关键字传参，顺序随意
```

规则：位置参数在前、关键字参数在后；关键字参数不能重复给同一个形参。

### 2.2 默认参数与可变默认值陷阱

默认值在**函数定义时求值一次**，若用可变对象做默认值，所有调用共用同一个对象：

```python
def bad(item, items=[]):       # 错误示范
    items.append(item)
    return items

bad("a")   # ['a']
bad("b")   # ['a', 'b'] —— 记住了上次的修改！

def good(item, items=None):    # 正确惯用写法
    if items is None:
        items = []
    items.append(item)
    return items
```

### 2.3 可变数量参数 *args / **kwargs

```python
def show(*args, **kwargs):
    print(args)      # 多余的位置参数 → 元组
    print(kwargs)    # 多余的关键字参数 → 字典

show(1, 2, x=3)      # (1, 2)  {'x': 3}
```

定义端星号决定收集方式（名字 args/kwargs 只是惯例）；调用端 `f(*lst)`、`f(**d)` 则是把列表/字典**展开**传参。

### 2.4 传参本质：对象引用

参数传递的是**对象引用的副本**——函数内对可变对象做原地修改，调用者可见；对形参重新赋值只影响局部：

```python
def change(items):
    items.append(2)     # 原地修改 → 调用者看得到
    items = [9]         # 重绑定 → 只改形参自己

nums = [1]
change(nums)
nums                    # [1, 2]
```

这与 C 篇"值传递 vs 传地址"的结论对应：Python 传的是"地址的副本"。

---

## 三、作用域

- 函数内赋值的名字默认是**局部变量**，函数结束即销毁；模块顶层的名字是全局变量，函数内可直接读。
- 函数内要**重新赋值**全局名字需 `global x` 声明（不推荐滥用，优先用参数和返回值传递）。
- 查找顺序 LEGB：局部 → 外层函数 → 全局 → 内置。

```python
count = 0
def incr():
    global count      # 不加这句，count += 1 会报 UnboundLocalError
    count += 1
```

---

## 四、lambda 与高阶函数

`lambda` 是只含一个表达式的匿名函数，表达式的值即返回值：

```python
square = lambda x: x * x
students = [("小林", 85), ("小周", 92)]
sorted(students, key=lambda s: s[1], reverse=True)   # 最典型用途：临时排序依据
```

函数是对象，可作参数传递（高阶函数）：

```python
def apply_twice(f, x):
    return f(f(x))

apply_twice(lambda n: n + 1, 0)    # 2
```

---

## 五、常用内置函数

无需 import，解释器直接提供。按用途分类：

### 5.1 类型与转换

| 函数 | 作用 |
| ---- | ---- |
| `type(x)` / `isinstance(x, T)` | 取类型 / 判类型（含子类，判 bool 时 `isinstance(True, int)` 为 True） |
| `int()` `float()` `str()` `bool()` `list()` `tuple()` `set()` `dict()` | 类型转换 |
| `id(x)` | 对象唯一编号（`is` 比较的就是它） |

### 5.2 数值与聚合

| 函数 | 作用 | 例 |
| ---- | ---- | ---- |
| `len(s)` | 长度（字符串/容器） | `len("hi") → 2` |
| `max()` `min()` `sum()` | 最值、求和（作用于可迭代对象） | `sum([1,2,3]) → 6`，可直接吃生成器表达式 `sum(n*n for n in nums)` |
| `abs()` `round()` | 绝对值、四舍五入（`round(2.5) → 2`，银行家舍入） | |
| `divmod(a,b)` | 同时取商和余 | `divmod(7,2) → (3,1)` |
| `pow(a,b)` | 幂，等价 `a**b` | |
| `any()` `all()` | 至少一个为真 / 全为真（空输入：False / True） | |

### 5.3 序列与迭代

| 函数 | 作用 | 例 |
| ---- | ---- | ---- |
| `range(start, stop, step)` | 整数序列（不含 stop） | `list(range(1,6,2)) → [1,3,5]` |
| `enumerate(seq, start=0)` | 遍历时附编号 | `(0,'a') (1,'b')` |
| `zip(a, b)` | 多序列按位配对，止于最短 | `[(a1,b1), ...]` |
| `sorted()` / `reversed()` | 返回排序新列表 / 逆序迭代器（支持 key、reverse） | `sorted((3,1)) → [1,3]` |
| `list()` `tuple()` `set()` | 容器互转 | `set("aab") → {'a','b'}` |
| `map(f, seq)` / `filter(pred, seq)` | 逐元素映射 / 筛选（返回迭代器） | `list(map(int, ["1","2"])) → [1,2]` |

### 5.4 交互与其他

| 函数 | 作用 |
| ---- | ---- |
| `print(*args, sep=' ', end='\n')` | 输出 |
| `input(prompt)` | 读一行，返回 str |
| `open()` | 打开文件（见文件操作篇） |
| `help(x)` / `dir(x)` | 查看文档 / 列出可用属性 |
| `sorted` 三件套 | `key=` 指定比较依据，`reverse=True` 降序 |

`eval(expr)` 会把字符串当表达式求值——仅可用于完全可信输入，一般场景应改用明确的解析逻辑。

### 5.5 collections 常用补充

```python
from collections import Counter
Counter("aba")                 # {'a': 2, 'b': 1}，计数利器
Counter("aba").most_common(1)  # [('a', 2)]
```

---

## 六、递归

函数调用自身，必须有**出口**且规模递减（与 C 篇一致）：

```python
def fact(n):
    if n == 0:
        return 1
    return n * fact(n - 1)

fact(5)    # 120
```

注意：Python 默认递归深度上限约 1000 层，超了抛 `RecursionError`；深递归场景应改写为循环。
