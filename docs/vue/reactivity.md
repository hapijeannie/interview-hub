---
title: Vue 响应式原理
tags: [Vue, 原理]
difficulty: 中等
updated: 2026-07-01
---

## 问题
Vue 3 的响应式系统是如何实现的？

## 回答
Vue 3 使用 ES6 Proxy 拦截对象的读写操作。`reactive()` 把普通对象包装成 Proxy，get 陷阱中收集当前访问该属性的副作用函数（依赖收集），set 陷阱中触发所有依赖该属性的副作用函数重新执行（触发更新）。副作用函数（如组件渲染函数、watch 回调）通过 `effect()` 注册，依赖关系保存在一个 `属性 -> 副作用集合` 的 WeakMap 中。

## 深入追问
- **为什么 Vue 3 从 `Object.defineProperty` 换成 `Proxy`？**
  `Object.defineProperty` 只能拦截已存在属性的读写，无法监听新增/删除属性，也无法拦截数组索引赋值和 `length` 变化；`Proxy` 可以直接拦截整个对象的所有操作，覆盖面更广，且不需要递归遍历所有属性提前劫持。
- **`ref` 和 `reactive` 的区别？**
  `reactive` 只能包装对象/数组类型；`ref` 可以包装任意类型（包括基本类型），内部通过一个 `.value` 属性的 getter/setter 实现响应式，对象类型的 `ref` 内部会自动调用 `reactive` 做深层响应式处理。

## 参考
- [Vue 官方文档：响应式基础](https://cn.vuejs.org/guide/essentials/reactivity-fundamentals.html)
- [Vue 官方文档：深入响应式系统](https://cn.vuejs.org/guide/extras/reactivity-in-depth.html)
