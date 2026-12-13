---
title: "代码块工具条测试"
date: "2026-12-13T21:40:00+08:00"
authors: ["Test Author"]
category: ["techne"]
tags: ["测试"]
public: true
---

## 带语言

下面的代码块应显示语言名 `js`，默认不换行。

```js
const message = "This is a deliberately long single line used to check the Toggle Wrap button: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
console.log(message);
```

## 不带语言

这个代码块没有指定语言，左上角应显示 `code`。

```
plain text line one
plain text line two
```

## 其他语言

```python
print("hello")
```
