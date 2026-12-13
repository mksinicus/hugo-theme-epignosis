---
title: "Lastmod 显示测试"
date: "2026-11-01T10:00:00+08:00"
lastmod: "2026-12-13T20:00:00+08:00"
authors: ["Test Author"]
category: ["techne"]
tags: ["测试"]
public: true
---

## 用途

这个页面用于检查文章头部的日期显示。`date` 与 `lastmod` 不在同一天时，日期后面会出现 `, updated <日期>`。

## 当前取值

- `date`：2026-11-01
- `lastmod`：2026-12-13

预期显示：`2026-11-01, updated 2026-12-13`。

## 同日情况

若 `lastmod` 与 `date` 是同一天，后缀应当省略，只显示原始日期。这一条用于以后回归检查。
