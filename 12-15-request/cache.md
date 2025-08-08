# Next 缓存

next 中的缓存，从 c 端到 s 端的顺序依次分别为：

1. 路由缓存（Router Cache）
2. 完整路由缓存（Full Route Cache）
3. 请求记忆（Request Memoization）
4. 数据缓存（Data Cache）

需要注意区分动态渲染和数据缓存，使用了动态函数，会使原本静态渲染的页面，变成动态渲染，但是页面中请求的数据不一定会变化，因为还存在数据缓存。

![缓存类型](./assets//缓存类型.png)

## 路由缓存

只有路由缓存是存放在客户端中，其余三种都存放在服务端。

按路由存储 rsc payload

当用户在路由之间导航，Next.js 会缓存访问过的路由段并预获取用户可能导航的路由（基于视口内的 <Link> 组件的 href 属性）

### 持续时间

会话级，刷新页面就会消失，会话超时也会消失：

- 静态渲染页面，5min
- 动态渲染页面，30s

动态路由缓存时间从 30 s 提升到 5 min 的方法：

1. `<Link prefetch={true}>` prefetch 默认为 true
2. const router = useRouter() router.prefetch('/dynamic-cat')

**无法退出路由缓存。** 但可以通过给 <Link> 组件的 prefetch 传递 false 来退出预获取，但依然会临时存储路由段 30s，这是为了实现嵌套路由段之间的即时导航。此外访问过的路由也会被缓存。

额外的临时无法生效方法：

1. 在 Server Action 中
   1. 通过 revalidatePath 或 revalidateTag 重新验证数据
   2. 使用 cookies.set 或者 cookies.delete 会使路由缓存失效，这是为了防止使用 cookie 的路由过时（如身份验证）
2. 调用 router.refresh 会使路由缓存失效并发起一个重新获取当前路由的请求，可能需要搭配 export const dynamic = 'force-dynamic' 配置成动态渲染使用

我感觉数据缓存时效也可以，毕竟数据缓存没了啥缓存都没用了。

### 路由缓存的问题

动态渲染只能让页面刷新或者初次请求的时候是准确的，但是导航的时候，因为客户端路由缓存的缘故，不会重新渲染页面和重发请求。如果有需求要在页面间切换时重新请求，则有如下解决办法：

1. 在 Server Action 中
   1. 通过 revalidatePath 或 revalidateTag 重新验证数据
   2. 使用 cookies.set 或者 cookies.delete 会使路由缓存失效，这是为了防止使用 cookie 的路由过时（如身份验证）
2. 调用 router.refresh 会使路由缓存失效并发起一个重新获取当前路由的请求，可能需要搭配 export const dynamic = 'force-dynamic' 配置成动态渲染使用
3. 用 a 标签代替 <Link> 组件，但是问题是页面会刷新

## 完整路由缓存

完整路由缓存缓存的是 html 和 rsc payload。

在 next 项目构建（build）时会执行一次渲染，这时候如果是静态渲染的页面，就会生成 html 和 rsc。动态渲染的页面在请求时才会渲染，所以不会缓存。

### 持续时间

永久。

如果要退出完整路由缓存，有两种方式：

- 重新构建（build）
- 重新验证数据，毕竟页面渲染依赖数据，数据变了页面自然变

具体手段如下：

1. 使用动态函数：使用动态函数后会改为动态渲染，此时数据缓存依然可以用
2. 使用路由段配置项：dynamic = 'force-dynamic' 或 revalidate = 0 这会跳过完整路由缓存和数据缓存，也就是说，每次请求时都会重新获取数据并渲染组件。此时路由缓存依然可以用，毕竟它是客户端缓存
3. 退出数据缓存：如果路由中有一个 fetch 请求退出了缓存，则会退出完整路由缓存。这个特定的 fetch 请求会在每次请求时重新获取，其他 fetch 请求依然会使用数据缓存。Next.js 允许这种缓存和未缓存数据的混合

### 与路由缓存的区别

1. 路由缓存发生在用户访问期间，将 RSC Payload 暂时存储在浏览器，导航期间都会持续存在，页面刷新的时候会被清除。完整路由缓存则会持久的将 RSC Payload 和 HTML 缓存在服务器上。
2. 完整路由缓存仅缓存静态渲染的路由，路由缓存可以应用于静态和动态渲染的路由

## 请求记忆

就是在 rsc 组件中使用 fetch 请求

### 工作原理

map 记忆，将相同参数和请求的 url 组成 key，值为接口返回值

```js
const map = {
  [`参数和请求url组成 key `]: `接口请求函数返回值`,
}
```

### 作用范围

- 请求记忆只存在**单次页面渲染期间**，当页面渲染完成后就会删除（手动刷新页面，也不会重新命中上一次渲染的缓存）。请求记忆**只应用于 React 组件树，在 router.js ，中间件中都不生效**
- 只适用于 GET

它的存在是为了避免组件树渲染的时候多次请求同一数据造成的性能影响。

如果希望禁用这种优化（最好不要），可以使用 AbortController api:

```js
const { signal } = new AbortController()
fetch(url, { signal })
```

### 类似知识点

next 中的 fetch 实现缓存功能是 next 自动包了一层。如果我们平时想要使用这种功能，或者说不在 rsc 中使用的话，可以使用 swr ，react query 或者 react cache。

突然想到，react 侧有这么多的请求缓存库，也许是因为 react 通过 props， context 传递数据，或许会造成整个链路组件的重渲染导致的性能问题（可能由于部分中间节点的改变），而通过缓存请求，只需要在根组件和叶子组件中调用请求就行，不需要传递下来。

## 数据缓存

### 作用范围

默认情况下，使用 fetch 的数据请求都会被缓存，这个缓存是持久的，它不会自动被重置。你可以使用 fetch 的 cache 和 next.revalidate 选项来配置缓存行为

### 持续时间

数据缓存在传入请求和部署中都保持不变，除非重新验证或者退出缓存。

重新验证又可以分为：

- 基于时间
  - fetch 配置 next.revalidate
  - 基于路由段的配置 export const revalidate = 3600
- 按需重新验证
  - 基于路径
  - 基于标识（tag）

退出缓存有两种方法：

- fetch 配置 { cache: 'no-store' }
- 使用路由段配置 export const dynamic = 'force-dynamic' 或者 export const fetchCache = 'force-no-store'

总结，退出数据缓存一共有如下几种方法：

1. fetch 请求添加了 cache: 'no-store'选项
2. fetch 请求添加了 revalidate: 0 选项
3. 基于路由段的配置 export const revalidate = 10
4. fetch 请求在路由处理程序中并使用了 POST 方法
5. 在 headers 或 cookies 方法之后使用 fetch 请求
6. 配置了路由段选项 const dynamic = 'force-dynamic'
7. 配置了路由段选项 fetchCache ，默认会跳过缓存
8. fetch 请求使用了 Authorization 或者 Cookie 请求头，并且在组件树中其上方还有一个未缓存的请求

