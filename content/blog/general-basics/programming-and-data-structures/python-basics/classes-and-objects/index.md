---
title: "Python基础 · 类和对象"
date: 2026-12-30
weight: 7
description: "类与实例、__init__ 与 self、类属性与实例属性、三种方法、继承与重写、多态与常用魔术方法。"
tags:
  - "Python"
---

## 一、类与实例

**类**定义一类对象怎么创建、有哪些行为；**实例**是按类创建出的具体对象。

```python
class Student:
    def __init__(self, name, age):    # 初始化方法
        self.name = name              # 实例属性
        self.age = age

    def introduce(self):              # 实例方法
        return f"我是{self.name}，{self.age}岁"

s1 = Student("小林", 18)              # 创建实例（"实例化"）
s2 = Student("小周", 20)              # 同一模板，各自独立的数据
print(s1.introduce())                 # 我是小林，18岁
```

### 1.1 __init__ 与 self

- 实例化时 Python 自动调用 `__init__` 设置初始状态；它必须返回 None（省略 return 即可）。
- `self` 是实例方法**第一个形参的惯用名**，指向"调用该方法的那个实例"——`s1.introduce()` 会自动把 `s1` 传给 `self`。
- 类定义本身不占实例数据；每次 `Student(...)` 得到一个独立对象。

### 1.2 实例属性 vs 类属性

```python
class Student:
    school = "第一中学"               # 类属性：属于类，所有实例共享

    def __init__(self, name):
        self.name = name              # 实例属性：各实例独立

a, b = Student("小林"), Student("小周")
a.school                              # 第一中学 —— 实例也能读类属性
a.school = "二中"                      # 这会给 a 新建一个实例属性，遮蔽类属性
Student.school                         # 类属性本身仍是 "第一中学"
```

规则：读取时"实例 → 类"逐级查找；**通过实例赋值只会创建实例属性**，要改共享值须经类名改。可变类属性（列表等）被实例 `append` 时是真正共享修改，尤其当心。

---

## 二、方法的三种形态

```python
class Demo:
    factor = 2

    def inst_method(self, x):         # 实例方法：自动收到实例 self
        return x * self.factor

    @classmethod
    def class_method(cls, x):         # 类方法：自动收到类 cls，常作替代构造器
        return cls(x * cls.factor)

    @staticmethod
    def static_method(x, y):          # 静态方法：什么都不自动收，只是归在这个类里的工具函数
        return x + y

d = Demo()
d.inst_method(3)      # 6      也可 Demo.inst_method(d, 3)
Demo.class_method(3)  # 12
d.static_method(1, 2) # 3
```

| | 自动第一参数 | 用途 |
| ---- | ---- | ---- |
| 实例方法 | `self`（实例） | 操作该对象的数据，绝大多数方法 |
| 类方法 `@classmethod` | `cls`（类） | 工厂方法、操作类级状态 |
| 静态方法 `@staticmethod` | 无 | 与类相关但不碰类/实例数据的工具函数 |

### 2.1 字符串表示：__str__ 与 __repr__

```python
class Student:
    def __init__(self, name): self.name = name
    def __str__(self):  return f"学生({self.name})"     # print/str() 用，给人看
    def __repr__(self): return f"Student({self.name!r})"  # 交互式/调试用，给开发者看

print(Student("小林"))   # 学生(小林)
```

约定：`__str__` 面向用户；未定义时回落到 `__repr__`；两者都必须返回字符串。

### 2.2 封装：下划线约定

Python 没有强制的 private，用命名约定表达意图：

```python
class Account:
    def __init__(self, balance):
        self._balance = balance      # 单下划线：内部使用，外部"请勿直接碰"（仅约定）
        self.__pin = "1234"          # 双下划线：名称改写为 _Account__pin，防止无意误用

    def deposit(self, amount):       # 通过方法控制修改，可加校验
        if amount <= 0:
            raise ValueError("金额必须为正")
        self._balance += amount
```

属性访问可升级为 `@property`，把方法当属性用，并给赋值挂校验：

```python
class Circle:
    def __init__(self, r):
        self.r = r                      # 会走下面的 setter

    @property
    def r(self):                        # 读 obj.r
        return self._r

    @r.setter                           # 写 obj.r = v
    def r(self, v):
        if v <= 0:
            raise ValueError("半径必须为正")
        self._r = v

    @property
    def area(self):                     # 派生值：像属性一样读，不用括号
        return 3.14159 * self._r ** 2

Circle(2).area          # 12.566...
Circle(-1)              # ValueError —— 非法值在赋值瞬间被拦截
```

---

## 三、继承与多态

### 3.1 继承与重写

```python
class Animal:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return "……"

class Dog(Animal):                    # Dog 继承 Animal
    def speak(self):                  # 重写：子类同名方法优先
        return "汪"

class Cat(Animal):
    def speak(self):
        return "喵"

d = Dog("旺财")
d.name                                # 继承来的 __init__ 正常工作
d.speak()                             # 汪
isinstance(d, Animal)                 # True —— 子类实例也是父类类型
```

### 3.2 super()

子类扩展而非完全替换父类行为时，用 `super()` 调父类版本：

```python
class Pet(Animal):
    def __init__(self, name, owner):
        super().__init__(name)        # 先让父类负责它擅长的部分
        self.owner = owner            # 再加子类特有属性
```

### 3.3 多态与鸭子类型

调用方对不同类的对象写同一句 `obj.speak()`，各对象按自己的实现响应——只要提供可用的方法，不要求共同父类（"走起来像鸭子就是鸭子"）：

```python
for a in [Dog("旺财"), Cat("咪咪")]:
    print(a.speak())          # 汪 / 喵，同一行代码两种行为
```

### 3.4 多层与多继承

- 继承可以成链：`Dog(Animal)`、`Animal(object)`；所有类最终继承 `object`。
- Python 支持多继承 `class C(A, B):`，方法按 **MRO（C3 线性化）**顺序查找，`C.__mro__` 可查看。入门阶段优先单继承 + 组合（"has-a"用把对象存成属性，"is-a"才用继承）。

---

## 四、常用魔术方法

形如 `__xxx__` 的方法让自定义对象支持内置语法：

| 方法 | 对应语法 |
| ---- | ---- |
| `__init__` | 实例化 `C(...)` |
| `__str__` / `__repr__` | `str(obj)` / 调试显示 |
| `__len__` | `len(obj)` |
| `__eq__` | `a == b`（不定义则按身份比较） |
| `__lt__` | `<` 比较，配合 `functools.total_ordering` 补全 |
| `__add__` | `a + b`（同理 `__sub__` `__mul__` 等） |
| `__getitem__` / `__setitem__` | `obj[k]` 读 / 写 |
| `__iter__` / `__next__` | for 迭代、`next()` |
| `__contains__` | `x in obj` |

```python
class Deck:
    def __init__(self, cards): self.cards = cards
    def __len__(self):  return len(self.cards)
    def __getitem__(self, i): return self.cards[i]     # 立刻获得索引和切片支持

deck = Deck([1, 2, 3])
len(deck)      # 3
deck[1]        # 2
```

---

## 五、对象模型要点

- 一切皆对象：数字、字符串、函数、类本身都是对象，都可赋给变量、放进容器。
- 实例数据的读写就是属性访问 `obj.attr`；方法也是属性，只是绑定了实例。
- `type(obj)` 返回它的类；`isinstance` 判类型时把子类算进来，**优先用 isinstance**。
- `==` 默认比身份，定义 `__eq__` 后比内容；`is` 永远比身份（同一对象）。

---

## 六、运算符重载示例

自定义对象也能支持 `+`、`==` 等内置语法：

```python
class Vec:
    def __init__(self, x, y): self.x, self.y = x, y

    def __add__(self, other):                 # v1 + v2
        return Vec(self.x + other.x, self.y + other.y)

    def __eq__(self, other):                  # == 比内容而非身份
        return (self.x, self.y) == (other.x, other.y)

    def __repr__(self):
        return f"Vec({self.x}, {self.y})"

Vec(1, 2) + Vec(3, 4)         # Vec(4, 6)
Vec(1, 2) == Vec(1, 2)        # True（没定义 __eq__ 时这里是 False）
```

---

## 七、属性的动态操作

```python
getattr(obj, "name", "无")    # 按字符串名字读属性，可给缺省值
hasattr(obj, "name")          # 是否有该属性
setattr(obj, "age", 18)       # 按名字赋值，等价 obj.age = 18
delattr(obj, "age")

obj.__dict__                  # 该【实例】自己的属性字典 {"name": ..., ...}
vars(obj)                     # 同上
```

适用场景：属性名来自运行期字符串（配置、用户输入、通用序列化）；日常代码直接 `obj.x` 即可，不必绕这一圈。

---

## 八、常见陷阱

| 陷阱 | 现象 | 正确做法 |
| ---- | ---- | ---- |
| 可变类属性 | `class C: items = []`，一个实例 append 后**所有实例**都看到 | 每实例独立的列表放进 `__init__`：`self.items = []` |
| 子类 `__init__` 忘调父类 | 父类负责的属性根本没建立 | 子类 `__init__` 开头先 `super().__init__(...)` |
| 实例属性与方法同名 | `obj.speak = 1` 之后 `obj.speak()` 报 TypeError——属性遮蔽了方法 | 属性与方法分开命名 |
| `type(obj) == 父类` 判类型 | 子类实例判 False | 用 `isinstance(obj, 父类)` |
| 绑定方法传递 | `obj.method` 已自动带上 self，作为回调直接传它 | 传 `obj.method`，不要画蛇添足传 `Class.method` 再自己补实例 |

---

## 九、综合示例：用类组织一份数据

```python
class Student:
    def __init__(self, name):
        self.name = name
        self.scores = []                  # 实例属性：各学生独立

    def add(self, s):
        if not 0 <= s <= 100:
            raise ValueError(f"非法分数 {s}")
        self.scores.append(s)

    @property
    def avg(self):
        return sum(self.scores) / len(self.scores) if self.scores else 0

    def __str__(self):
        return f"{self.name} 均分 {self.avg:.1f}"

cls = [Student("小林"), Student("小周")]
for st, ss in zip(cls, [[90, 80], [70, 95]]):
    for s in ss:
        st.add(s)

print(max(cls, key=lambda st: st.avg))    # 小林 均分 85.0
for st in sorted(cls, key=lambda st: st.avg, reverse=True):
    print(st)                             # 小林 均分 85.0 / 小周 均分 82.5
```

这个例子串起本篇与函数篇的机制：`__init__` 建实例数据、方法封装行为、`@property` 提供只读派生值、`__str__` 定制打印、`key=` 复用高阶函数——类不是孤立语法，而是把"数据 + 操作数据的函数"绑在一起的常规手段。
