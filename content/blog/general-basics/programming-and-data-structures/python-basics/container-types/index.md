---
title: "Python基础 · 容器类型"
date: 2026-12-30
weight: 2
description: "列表/元组/字典/集合的操作与惯用法（切片、栈队列、多关键字排序、分组计数）、容器选型、赋值/浅拷贝/深拷贝。"
tags:
  - "Python"
---

## 一、容器总览

| 类型       | 字面量        | 有序   | 可变  | 元素可重复 | 典型用途        |
| -------- | ---------- | ---- | --- | ----- | ----------- |
| 列表 list  | `[1, 2]`   | ✔    | ✔   | ✔     | 一组同类的有序数据   |
| 元组 tuple | `(1, 2)`   | ✔    | ✘   | ✔     | 固定记录、可作字典键  |
| 字典 dict  | `{"a": 1}` | 按插入序 | ✔   | 键不可重复 | 键→值映射查找     |
| 集合 set   | `{1, 2}`   | ✘    | ✔   | ✘     | 去重、成员判断、交并差 |

可变/不可变是核心分界：**不可变类型**（int/float/bool/str/tuple）内容创建后固定；**可变类型**（list/dict/set）原地修改。

**四种容器的共同操作**：

```python
x in c                  # 成员判断（set/dict 平均 O(1)；list 最坏 O(n)）
len(c)                  # 元素个数
for item in c: ...      # 迭代
list(c)                 # 容器互转（dict 转 list 得到键列表）
a, b, *rest = c         # 解包
```

**选型一句话**：有序且要改 → list；固定记录/要作键 → tuple；按键查值 → dict；去重/频繁成员判断 → set。

---

## 二、列表 list

增删改：

```python
nums = [3, 1, 2]
nums.append(9)          # 尾部加一个元素 → [3,1,2,9]
nums.extend([4, 5])     # 逐个追加可迭代对象的元素（append 会把整个列表当一个元素）
nums.insert(0, 7)       # 指定位置插入
nums.remove(7)          # 按值删首个（没有则 ValueError）
nums.pop()              # 按索引删并返回，默认最后一个
nums[0] = 8             # 替换单个元素
nums[1:3] = [0, 0]      # 切片整体赋新列表（长度可以不等，会伸缩）
del nums[1]
```

查与算：

```python
len(nums)               # 长度
3 in nums               # 成员判断
nums.index(3)           # 首次出现下标（没有则 ValueError）
nums.count(3)           # 出现次数
[0] * 5                 # 快速建定长列表 → [0,0,0,0,0]
[3, 4] + [5]            # 拼接生成新列表 → [3,4,5]
min(nums), max(nums), sum(nums)    # 内置聚合直接作用于列表
```

嵌套列表（二维）：

```python
grid = [[1, 2, 3], [4, 5, 6]]     # 2 行 3 列
grid[1][2]                         # 6 —— 先行后列
for row in grid:                   # 按行遍历
    for x in row:
        print(x, end=" ")
```

排序：

```python
sorted(words, key=len, reverse=True)   # 返回新列表；list.sort() 原地排但返回 None
```

`key=` 接收"取比较依据"的函数，是 Python 排序的核心机制（如 `key=lambda rec: rec[1]` 按第二条排）。

切片全家桶：

```python
nums = [0, 1, 2, 3, 4, 5]
nums[1:4]      # [1, 2, 3]  不含终点
nums[:3]       # 前三个
nums[-2:]      # 最后两个
nums[::2]      # 隔一个取一个
nums[::-1]     # 反转副本
nums[1:3] = [] # 切片删除 → [0, 3, 4, 5]
```

栈与队列：

```python
stack = []
stack.append(1); stack.pop()       # 尾部进出 → 后进先出的栈，均 O(1)

queue = []
queue.append(1); queue.pop(0)      # 头删尾加是队列，但 pop(0) 为 O(n)
from collections import deque
dq = deque([1, 2])
dq.appendleft(0); dq.popleft()     # 频繁两端操作换 deque，均 O(1)
```

排序稳定性与多关键字：Python 排序是**稳定的**（相等元素保持原有先后）。多关键字直接给元组 key：

```python
sorted(records, key=lambda r: (r[0], -r[1]))   # 先按第 1 列升序，同组内按第 2 列降序
```

嵌套推导式降维：

```python
flat = [x for row in grid for x in row]        # 二维 → 一维
```

---

## 三、元组 tuple

```python
point = (3, 5)
single = (42,)        # 单元素必须加逗号，(42) 只是整数
x, y = point          # 解包；first, *rest = [1,2,3] → rest=[2,3]
t = tuple([1, 2])     # 互转：tuple(list) / list(tuple)
```

- 不可变 = 不能增删改元素、不能给 `t[0]` 赋值；但若元素本身是列表，**列表内容仍可原地改**（变的不是元组里那个引用）。
- 典型用途：一条固定记录（坐标、函数多返回值）、作字典键或进集合（内容全可哈希时）。
- 具名元组给字段起名，比下标可读：

```python
from collections import namedtuple
Color = namedtuple("Color", "r g b")
c = Color(255, 128, 0)
c.r, c.g              # 255, 128
```

元组比较按**逐元素字典序**，天然适合做复合排序键：

```python
(1, 9) < (2, 0)                        # True —— 第一元素已分胜负
sorted([(2,'b'), (1,'c'), (1,'a')])    # [(1,'a'), (1,'c'), (2,'b')]
```

什么时候用元组而不是列表：数据不该再被改（常量语义，传递更安全）、要作字典键/进集合、表示一条记录（坐标、多返回值）、创建与访问略快。

---

## 四、字典 dict

```python
scores = {"小林": 90, "小周": 85}
scores["小林"]              # 键不存在抛 KeyError
scores.get("小陈", 0)       # 不存在返回默认值，不抛异常、也不写入
scores["小陈"] = 77         # 新键插入；对已有键赋值是覆盖
"小林" in scores            # in 判断的是【键】
del scores["小周"]
```

遍历：

```python
for k, v in scores.items():     # 同时拿键值；keys()/values() 单独遍历
    print(k, v)
```

批量操作：

```python
scores.update({"小吴": 88})       # 批量合并/覆盖；3.9+ 也可 scores | {...}
scores.pop("小吴")                # 删除并返回值（键可能不存在时 pop(k, None)）
scores.setdefault("小郑", 60)     # 键不存在才写入默认值
list(scores)                      # 所有键的列表
```

嵌套与排序：

```python
students = {"小林": {"math": 90}, "小周": {"math": 85}}
students["小林"]["math"]                        # 90
sorted(scores.items(), key=lambda kv: kv[1])    # 按键值对列表按值排序
```

要点：

- **键必须可哈希**：int/str/tuple（元素均可哈希）可以，list/dict/set 不行。
- Python 3.7+ 保证保留插入顺序。
- 统计计数惯用法：`counts[ch] = counts.get(ch, 0) + 1`（更省事用 `collections.Counter`）。

更多构造方式：

```python
d1 = dict(name="小林", age=18)         # 关键字形式
d2 = dict([("a", 1), ("b", 2)])        # 键值对列表
d3 = dict.fromkeys(["a", "b"], 0)      # 统一默认值
merged = {**d1, "age": 19}             # 解包合并并覆盖（3.9+ 也可 d1 | {"age": 19}）
```

分组（值为列表）：

```python
groups = {}
for name, cls in [("小林", "A"), ("小周", "B"), ("小陈", "A")]:
    groups.setdefault(cls, []).append(name)
# {'A': ['小林', '小陈'], 'B': ['小周']}
```

排序：

```python
sorted(scores.items())                        # 按键
sorted(scores.items(), key=lambda kv: kv[1])  # 按值
min(scores, key=scores.get)                   # 值最小的键
```

collections 两件套（比手写 get/setdefault 更顺）：

```python
from collections import defaultdict, Counter
g = defaultdict(list)                 # 缺键自动建空列表
for k, v in [("A", 1), ("B", 2), ("A", 3)]:
    g[k].append(v)                    # {'A': [1, 3], 'B': [2]}

c = Counter("banana")                 # Counter({'a': 3, 'n': 2, 'b': 1})
c["z"]                                # 0 —— 读不存在的键不报错
c.most_common(2)                      # [('a', 3), ('n', 2)]
```

---

## 五、集合 set

```python
s = {1, 2, 2, 3}          # 自动去重 → {1,2,3}
empty = set()             # 注意 {} 是空【字典】
s.add(4); s.remove(5)     # remove 不存在报 KeyError，discard 静默
set(s) <= set([1,2,3,4])  # 子集判断（issubset）；isdisjoint 判无交集
{1,2} & {2,3}             # 交 → {2}；| 并；- 差；^ 对称差
list(set(nums))           # 列表去重（不保序；要保序用 dict.fromkeys）
frozenset(s)              # 不可变集合：可作字典键、可进集合
```

- 元素必须**可哈希**（列表不能进集合）。
- 成员查询平均 O(1)，大量"是否存在"判断时把 list 转 set 再用 `in`。
- 集合无序，不能下标取值；要顺序就转回 list。

实用惯用法：

```python
a, b = {"x", "y"}, {"y", "z"}
a & b                 # 共有 → {'y'}
a - b                 # a 有 b 无 → {'x'}
a ^ b                 # 不共有 → {'x', 'z'}
set(nums1) & set(nums2)    # 两列表求公共元素，比双重循环快得多
```

---

## 六、赋值、浅拷贝、深拷贝

一句话区分：**赋值不产生新对象；浅拷贝只新建最外层；深拷贝层层都新建**。用嵌套列表最能看出差别：

```python
a = [1, 2, [30, 40]]        # 第 3 个元素是内层子列表

b = a                        # ① 赋值：只是多起了一个名字，b is a → True
c = a.copy()                 # ② 浅拷贝：新外层，内层子列表仍共用（a[:] / list(a) 等价）
from copy import deepcopy
d = deepcopy(a)              # ③ 深拷贝：外层内层全部新建，彻底独立
```

```text
① 赋值 b = a —— 两个名字，一个对象
   a ──┐
       ├──→ [1, 2, ●] ──→ [30, 40]
   b ──┘

② 浅拷贝 c = a.copy() —— 外层列表是新的，内层子列表共用
   a ──→ [1, 2, ●] ──┐
                     ├──→ [30, 40]
   c ──→ [1, 2, ●] ──┘

③ 深拷贝 d = deepcopy(a) —— 每层都是新对象，互不相干
   a ──→ [1, 2, ●] ──→ [30, 40]

   d ──→ [1, 2, ●] ──→ [30, 40]
```

（● 表示"指向内层子列表的引用"；②中两条线汇入**同一个** [30, 40]，这就是"共用"。）

逐个实验（以上面的 a 为准，看"改 b/c/d 会不会波及 a"）：

| 操作 | a 变吗 | 原因 |
| ---- | ---- | ---- |
| `b.append(5)` | **变** | b 就是 a——同一对象 |
| `c[0] = 9` | 不变 | 外层容器各自独立，改顶层位置互不影响 |
| `c[2].append(300)` | **变** | c[2] 和 a[2] 是**同一个子列表** |
| `d[2].append(300)` | 不变 | 子列表也被拷贝成了新的 |

判断口诀：**只碰顶层 → 浅拷贝够用；有嵌套且会改内层 → deepcopy**。

同源的坑：`[[0]*3]*2` 造出的"二维列表"两行是**同一个子列表**，改一处两行齐变；正确写法是推导式 `[[0]*3 for _ in range(2)]`（每轮新建子列表）。`a = b = []` 也是同理——两个名字，一个列表。
