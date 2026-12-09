# 拼音小字帖

把一段诗词变成一份标注好带声调拼音的 A4 打印页：拼音与每个汉字上下对齐，页面简洁干净，直接用浏览器打印就能交给孩子。

给 5 岁孩子学拼音用。文本在浏览器本地注音，不上传任何内容。

![默认预览](.impeccable/review/desktop.png)

## 快速开始

```bash
npm install
npm run dev      # 本地开发，打开 http://localhost:5173
npm run build    # 产出 dist/index.html（单文件，可离线双击打开）
npm run preview  # 预览构建结果
npm test         # 逐字核对 10 首预设诗的读音
```

`dist/index.html` 把 JS、CSS、字体全部内联成一个约 2.4MB 的 HTML。拷到别的电脑、发给家人，双击就能用，不需要网络。

## 用法

1. 左侧选一首预设诗，或者直接粘贴任意中文段落。
2. 右侧立刻出现带拼音的 A4 纸；点纸面上任意一个汉字，可以改它的读音（多音字会猜错，改一次就记住了）。
3. 按需调字号（10–20mm，默认 14mm）和显示方式：
   - **显示**：汉字与拼音都在
   - **描红**：变成浅粉色，给孩子盖着描
   - **隐藏**：留白让孩子默写或自己读
4. 辅助开关：田字格、拼音四线格、声调着色、声调口诀图、姓名日期栏。
5. 点右上角「打印」，或按 ⌘P / Ctrl+P。

内容与开关都存在浏览器本地，下次打开还是上次那首诗。

### 打印设置

- 纸张选 **A4**、方向 **纵向**、边距选 **无**（页面自己控制 14mm 页边距）。
- 如果田字格、四线格或声调颜色没印出来，在打印对话框里展开「更多设置」，勾选 **背景图形**。这是浏览器打印的通用坑，不是页面的问题。

打印结果与屏幕预览一致：纸面所有尺寸写毫米，屏幕只是等比缩放。

## 项目结构

```
index.html                 页面骨架（左栏表单 + 右栏预览 + 隐藏的测量纸）
src/main.js                状态、表单绑定、渲染调度
src/lib/annotate.js        逐字注音，标点/空白/拉丁字母分类，多音字校正键
src/lib/presets.js         10 首预设诗与人工校正、期望读音
src/lib/sheet.js           纸面排版：统一列宽、四线三格、分页
src/lib/rosette.js         品牌团花（代码生成的对称复合路径）
src/lib/popover.js         改读音浮层
src/styles/app.css         工具外壳：朱红侧栏、剪口、镂空控件
src/styles/sheet.css       纸面：田字格、四线格、声调色、打印样式
scripts/verify-presets.mjs 读音回归测试
scripts/explore-pinyin.mjs 多音字排查工具
scripts/subset-font.py     从完整字体里裁出 GB2312 子集
```

## 几处实现要点

**整齐靠统一列宽。** 全页只用一个列宽：`max(汉字字号 × 1.2 + 0.1 × 字号, 该页最宽拼音 + 0.2 × 字号)`。最宽拼音由 canvas `measureText` 实测得出，所以 `chuáng` 这种长音节也不会把行挤歪。行长不下就换行，绝不压缩列宽。

**四线三格不是画上去的，是量出来的。** 拼音字号 = 汉字 × 0.4，四线位置由 Andika 的 `fontBoundingBoxAscent/Descent` 与 `ǎ / x / g` 的 `actualBoundingBox*` 算出，保证声调符号落在第一条线以下、字母主体坐在中音区。

**分页靠一张看不见的纸。** 与真纸同尺寸的 `.sheet--measure` 隐在屏幕外，用来量每块内容的高度，贪心装箱；放不下的行从句末标点处拆开，句末标点与最后一个字绑成一组，不会孤零零掉到下一行。

**字体内嵌。** 霞鹜文楷 GB2312 子集（约 6900 字，1.5MB）与 Andika（latin + latin-ext 两个子集）都随页面打包。Andika 必须分成两个 `unicode-range`：`ā ǎ ǖ` 这些在 latin-ext，`á à ü` 这些在 latin，少了哪个都会掉字。

## 已知限制

- 多音字靠 pinyin-pro 猜，`曲`、`朝`、`还` 这几处已在预设里人工校正；别的诗遇到读错，点那个字改一次即可。
- 楷体是 GB2312 子集，极少见的生僻字会回落到系统楷体。
- 产品名「拼音小字帖」为暂定。

## 文档与素材

- `PRODUCT.md`：产品意图、用户、约束
- `DESIGN.md`：设计系统（配色、字体、纸面排版公式、命名规则）
- `.impeccable/`：设计方向说明、设计 token 快照、评审截图

## 授权

- 霞鹜文楷 LXGW WenKai：SIL Open Font License 1.1，见 `src/assets/fonts/OFL.txt`
- Andika：SIL Open Font License 1.1，通过 `@fontsource/andika` 分发
- 拼音库 [pinyin-pro](https://github.com/zh-lx/pinyin-pro)：MIT
