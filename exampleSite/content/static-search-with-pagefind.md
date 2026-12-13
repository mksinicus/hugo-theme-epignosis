---
title: "用 Pagefind 搭一个纯前端搜索页"
date: "2026-12-13T15:00:00+08:00"
authors: ["Test Author"]
category: ["techne"]
tags: ["搜索", "Pagefind", "前端"]
public: true
---

## 为什么用纯前端搜索

静态站点没有后端，搜索只能依赖在构建阶段生成的索引。Pagefind 在构建完成后扫描输出目录，切分页面文本并生成按块存储的索引，浏览器端只按需加载命中的片段。这样既不需要数据库，也不需要额外的服务进程。

## 基本调用方式

页面里以 ES module 的方式载入 `pagefind.js`，然后调用 `search`：

```js
const pagefind = await import("/pagefind/pagefind.js");
const search = await pagefind.search("主题");
const first = await search.results[0].data();
console.log(first.meta.title, first.url);
```

返回的 `results` 是整个结果集，后面的分页只是在客户端切片，不需要再次请求索引。

## 分页的取舍

搜索结果多时，一次性渲染全部条目会拖慢页面。按页切片、只渲染当前页，可以把 DOM 规模控制在一个稳定的范围。页码状态放在 URL 查询参数里，刷新和分享都能保留位置，这是 {{< bilink "hugo-theme-development-workflow.md" "主题开发流程" >}} 里也会用到的同一种思路。

{{< note "注意" >}}

索引缺失时，搜索页应给出明确提示，而不是一直停在加载状态。开发服务器不会生成 Pagefind 索引，必须使用完整构建。

{{< /note >}}

## 结果摘要

Pagefind 返回的 `excerpt` 已经包含命中词高亮标记，直接插入结果列表即可。标题、地址和摘要三项就够用了，额外的元数据可以在页面头部用 `data-pagefind-meta` 补充。
