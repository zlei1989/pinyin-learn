---
name: 拼音小字帖
description: 把诗词变成带声调拼音的 A4 打印页
colors:
  cinnabar: "#c8102e"
  cinnabar-deep: "#a50d25"
  cinnabar-hair: "#dc3a51"
  paper: "#fffdf8"
  on-cinnabar: "#ffffff"
  on-cinnabar-soft: "#ffe3e8"
  desk: "#ece6da"
  desk-line: "#d9d2c5"
  ink: "#1c1a17"
  ink-soft: "#5c564c"
  ink-faint: "#857e72"
  grid-line: "#b4ad9f"
  grid-dash: "#cdc6b8"
  rule-line: "#cfc8ba"
  rule-line-mid: "#b9b1a2"
  trace: "#d2667c"
  tone-ping: "#c8102e"
  tone-yang: "#c4790a"
  tone-shang: "#2f7d6b"
  tone-qu: "#2b5fa8"
typography:
  display:
    fontFamily: "LXGW WenKai, Kaiti SC, STKaiti, KaiTi, serif"
    fontSize: "27px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.04em"
  body:
    fontFamily: "LXGW WenKai, Kaiti SC, STKaiti, KaiTi, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.08em"
  pinyin:
    fontFamily: "Andika, Century Gothic, Avenir Next, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.4em"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  xs: "3px"
  sm: "4px"
  md: "6px"
  lg: "8px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "20px"
  xl: "28px"
components:
  button-print:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "9px 14px"
  button-print-hover:
    backgroundColor: "#302c26"
    textColor: "{colors.paper}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.on-cinnabar}"
    rounded: "{rounded.pill}"
    padding: "6px 10px"
  chip-selected:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.cinnabar-deep}"
    rounded: "{rounded.pill}"
    padding: "6px 10px"
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "9px 11px"
  segment-selected:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "7px 4px"
---

# Design System: 拼音小字帖

## Overview

**Creative North Star: “一张剪开的红纸”**

工具本身就是那张被剪开的红纸：左侧整块朱红，右缘留着月牙纹剪口，控件是纸上挖空的窗口，露出底下的宣纸白，品牌标记是一枚剪出来的团花。孩子最终拿到的那张纸却是安静的白纸，只落一条朱红短线、一个姓名日期栏，和一整页为写字而生的格子。工具的花哨属于家长这一侧，纸面的克制属于孩子那一侧，两者由同一套剪纸语汇连起来——镂空、套色、剪口。

密度是疏朗的：左栏是单列表单，从上到下一件事一件事地给；右栏除了纸什么都不放。装饰只用两种手段：真实的纸（颜色、剪口、阴影）和真实的格子（田字格、四线三格），不叠加纹理、渐变、玻璃或描边花纹。四种声调借用套色剪纸的四层彩纸，颜色只落在带声调的元音那一个字母上，其余墨黑。

**Key Characteristics:**
- 朱红纸侧栏 + 月牙纹剪口 + 镂空白窗口，工具与纸共用一套剪纸语汇
- 纸面极简：一条朱红短线、姓名日期栏，此外只有格子与字
- 四层套色声调：红、杏黄、石绿、靛蓝，只染调号所在的元音
- 所有纸面尺寸以毫米为单位，屏幕预览只是等比缩放，所见即所印
- 楷体承担汉字与品牌，Andika 承担拼音，界面文字用系统无衬线

## Colors

一套朱红宣纸的配色：一个红、一张白、一撮墨，再加四层套色的彩纸。

### Primary
- **Cinnabar 朱红** (#c8102e): 工具侧栏的整块底色、选中 chip 的描边、聚焦环、打印进度提示的强调。它是这套系统里唯一大面积的反白底。
- **Cinnabar Deep 朱红（深）** (#a50d25): 白底 chip 上的文字、滚动条滑块，也是红底上需要更沉一档的那一层。
- **Cinnabar Hair 朱红（发丝）** (#dc3a51): 红底上的 1px 分隔线、chip 的默认描边、滑杆轨道。它比主红淡一档，用来在红底上"不提声地"画线。

### Secondary
- **Tone Ping 阴平 · 朱红** (#c8102e): 一声的调号。
- **Tone Yang 阳平 · 杏黄** (#c4790a): 二声的调号。
- **Tone Shang 上声 · 石绿** (#2f7d6b): 三声的调号。
- **Tone Qu 去声 · 靛蓝** (#2b5fa8): 四声的调号。

### Neutral
- **Paper 宣纸白** (#fffdf8): 纸面底色、镂空窗口的底色、popover 的底色。比纯白暖一点，是"纸"而不是"屏幕"。
- **Desk 桌面** (#ece6da): 预览区的桌面底色，配 1px 点阵（rgba(28,26,23,.05)，16px 网格）。
- **Desk Line 桌线** (#d9d2c5): 桌面上的分隔线与滚动条。
- **Ink 墨** (#1c1a17): 正文、汉字、打印按钮底色。
- **Ink Soft 墨（淡）** (#5c564c): 次级说明、口诀图线条。
- **Ink Faint 墨（更淡）** (#857e72): 页脚、姓名日期下面的横线、占位符。
- **Grid Line 格线** (#b4ad9f) / **Grid Dash 格虚线** (#cdc6b8): 田字格的外框与十字虚线。
- **Rule Line 四线格** (#cfc8ba) / **Rule Line Mid 四线格中线** (#b9b1a2): 四线三格的上下线和中间两条线。中线略深，让孩子看清中音区在哪。
- **Trace 描红** (#d2667c): 描红模式下字与拼音的颜色。浅到能盖着描，深到 3.4:1 对比度、打印出来仍是个字。

### Named Rules
**The Four Inks Rule.** 四层套色只用来染声调符号所在的元音，不染整个音节、不染汉字、不做背景色块。拼音其余字母永远是墨。

**The One Red Surface Rule.** 整块朱红只出现在工具侧栏。纸面、预览、弹层里出现的红只能是描边、短线、调号和小圆点。

## Typography

**Display / Body Font:** 霞鹜文楷 LXGW WenKai，随页面内嵌 GB2312 子集（约 6900 字，1.5MB），回落到 Kaiti SC / KaiTi
**Pinyin Font:** Andika（内嵌 latin + latin-ext 两个子集），单层 a、ü 与 ā á ǎ à 全都齐
**Label Font:** 系统无衬线（PingFang SC / Microsoft YaHei 系列）

**Character:** 楷体是"手写的教科书"，正是孩子学写字时看到的样子；Andika 是专为识字教学设计的无衬线拼音体，字母形状不装饰、ü 的两点清楚。两者一大一小、一柔一明确，纸面的层级单靠字号与字体就分得开。

### Hierarchy
- **Display** (700, 27px, 1.15, 0.04em): 左栏品牌名「拼音小字帖」，唯一的粗体楷书。
- **Body** (400, 17px, 1.75): 诗词输入框，行距拉开以便逐句核对。
- **Paper Title** (400, 0.64 × 汉字字号, 1): 纸面标题，按汉字字号等比缩放，带自己的拼音。
- **Paper Hanzi** (400, 10–20mm, 1): 纸面正文汉字，默认 14mm，直接写毫米。
- **Pinyin** (400, 0.4 × 汉字字号, line-height = 四线格带高): 每个汉字正上方的拼音，白空间等宽、不换行。
- **Label** (400, 12–13px, 0.08em): 表单小节标题、状态值、kbd 键帽。

### Named Rules
**The Pinyin Is Not Decoration Rule.** 拼音的字号、行高、基线位置全部由 Andika 的真实度量算出（`fontBoundingBoxAscent` 与 `ǎ / x / g` 的 `actualBoundingBox`），四线三格必须穿过字母的正确位置。宁可调大写字号，也不许让调号顶到第一条线上。

**The One Face Rule.** 汉字只用楷体，不用黑体、不用宋体、不混排。系统楷体只是内嵌字体加载前的兜底。

## Layout

桌面是 384px 固定左栏 + 剩余宽度的预览区，视口高度锁死（`grid-template-rows: minmax(0, 1fr)`），左栏内部滚动，预览区不随内容撑高——否则缩放会失控。

预览区把一张 210×297mm 的纸等比缩放（`--scale`，上限 1.3）居中摆在一片点阵桌面上；多页时依次向下排列，页与页之间 28px。

纸面固定 210×297mm，内边距 14mm / 14mm / 12mm，版心 182×271mm。正文里每个字占一列，全页列宽统一：

- `--col = max(汉字字号 × 1.2 + 0.1 × 字号, 该页最宽拼音 + 0.2 × 字号)`（canvas `measureText` 实测）
- 拼音带高 = 拼音字号 × `--band-k`（按 Andika 度量算出，约 1.6）
- 诗句一句一行，行距 `0.5 × 字号`；空行 `1.2 × 字号`
- 句末标点与最后一个字绑成一组，行宽外扩 `0.3 × --col` 让标点悬挂，不为一个逗号折行
- 页眉：标题（0.64 ×）、作者（0.44 ×）与作者下方 26mm × 0.35mm 的朱红短线；作者为空时连短线一起不出现；第二页起压缩成一行小字标题 + 细线
- 页脚：`12mm` 之上居中的 `1 / N`

窄屏（≤860px）：预览钉在屏幕上部（`56vh`，sticky），表单在下方滚动；诗词输入框随内容长高，上限 40vh。

### Named Rules
**The Paper-First Rule.** 纸面上的一切尺寸写毫米，不写 px、不写 rem、不跟随屏幕。屏幕上的纸只是这张纸乘一个缩放系数。

**The Aligned Column Rule.** 全页只有一种列宽。任何一个字的拼音再长，也不会把这一行挤歪；行长不下就换行，绝不压缩列宽。

## Elevation & Depth

工具是平的：红纸、白窗口、墨线，没有阴影，也不该有——剪纸贴在桌上，不浮起来。深度只出现在两处真实物体上：桌面上的那张纸，和临时浮起的改读音层。

### Shadow Vocabulary
- **纸落在桌上** (`box-shadow: 0 1px 2px rgba(28, 26, 23, 0.1), 0 10px 30px rgba(28, 26, 23, 0.14)`): 每一页 `.frame`，随页数重复。
- **浮层** (`box-shadow: 0 1px 2px rgba(28, 26, 23, 0.1), 0 14px 36px rgba(28, 26, 23, 0.22)`): 改读音的 popover。
- **滑杆圆钮** (`box-shadow: 0 1px 3px rgba(28, 26, 23, 0.28)`): 宣纸白圆钮，唯一带明显自身阴影的小控件。

### Named Rules
**The Flat-By-Default Rule.** 除"纸"与"浮层"外不加阴影。控件靠镂空（白底）和描边分层，不靠投影。

## Shapes

小圆角、真纸边、格子。交互控件圆角 3–8px（复选框 3、输入 4、按钮与分段轨道 6、浮层 8），预设 chip 是全圆胶囊——它们像剪下来的小纸片。

纸的边缘是一排 12px 的半圆剪口（`mask` 沿右缘重复），复刻折纸剪窗花留下的月牙纹。这是整套系统唯一"剪"出来的轮廓，别处不重复。

纸面上的形是两套教学格：田字格（1px 实线外框 + 虚线十字）与四线三格（四条发丝线，中间两条略深）。格子随字号缩放，线宽固定 1px（打印约 0.265mm）。格线一律画在字底下——字压格，格不压字，笔画不被发丝线切开。红纸上的品牌团花是代码生成的对称复合路径（`fill-rule: evenodd`），不是位图。

### Named Rules
**The Hollow Window Rule.** 红纸上的输入框、分段控件选中的那一格、打印按钮旁的键帽，都是"挖空的窗口"：宣纸白底 + 墨字 + 无边框。红纸上不出现浅灰控件。

## Components

### Buttons
- **Shape:** 小圆角（6px），高约 36px
- **Primary（打印）:** 墨黑底 + 宣纸白字，600 字重，14px，内边距 9px 14px，右侧带一个 ⌘P / Ctrl+P 键帽（11px、28% 白描边、3px 圆角）。悬停时底色提亮到 #302c26。
- **Hover / Focus:** 打印按钮悬停只改底色；所有按钮与控件的 `:focus-visible` 用"朱红 + 白"双层环（`0 0 0 2px red, 0 0 0 4px paper`），在红底与白底上都能看清。

### Chips（预设诗词）
- **Style:** 透明底 + 1px 朱红发丝描边 + 全圆角，白字 13px；悬停时加 14% 透明白。
- **State:** 选中（`aria-pressed="true"`）翻转为宣纸白底、朱红深字、600 字重——像从红纸上剪下一块白。

### Inputs / Fields
- **Style:** 宣纸白底、无边框、4px 圆角、内阴影 1px `rgba(28,26,23,.1)`，墨色文字 15px；诗词框用楷体 17px、行高 1.75，高度由 JS 跟内容长。
- **Focus:** 内阴影保留，外加朱红 2px + 白 2px 双层环。
- **Error:** 改读音浮层里输入非法拼音时，显示 `#b4232c` 的一行说明，不抖动、不弹窗。

### Navigation
无导航。整个应用是单页，左栏是从上到下的单向表单流。

### 纸面格子（signature）
- **田字格:** 外框 `inset 0 0 0 1px #b4ad9f`，十字虚线由两条 `repeating-linear-gradient`（0.7mm 实、0.5mm 空）画成，只画在汉字、空格、拉丁字母上，标点上方不画。
- **四线三格:** 四条 0.7px 线，位置由 JS 按 Andika 度量写入 `--py-l1..l4`；关闭拼音时随之消失。
- **格在字下:** 两套格线都是 `z-index: -1` 的伪元素，且各自所在的 `.py` / `.hz` 用 `isolation: isolate` 困住，所以格线永远在笔画底下；不要把它们改回普通绝对定位。
- **改读音:** 点纸面任何汉字弹出浮层，列出该字候选读音 + 自定义输入；手工改过的字在拼音下点一颗 1.1mm 朱红小圆点。

## Do's and Don'ts

### Do:
- **Do** 把纸面的每个尺寸写成毫米，并在改动后核对版心仍是 182mm、一句一行仍放得下。
- **Do** 让声调颜色只落在带调元音上；其余拼音字母保持墨色。
- **Do** 保持左栏单向流：品牌 → 诗词 → 标题作者 → 字号 → 显示方式 → 辅助开关。
- **Do** 在红底上用 `#ffe3e8` 而不是灰色做次级文字；在宣纸白上用 `#5c564c`。
- **Do** 每个控件都带可读文字标签，键盘 Tab 能走完并看得见焦点环。

### Don't:
- **Don't** 在纸面加第二个装饰物。朱红短线与姓名日期栏已经占满"装饰预算"。
- **Don't** 用投影来给红纸上的控件分层；用镂空白底。
- **Don't** 把拼音或汉字放进卡片、描边框、彩色底块里——格子本身就是格子。
- **Don't** 为放下一句诗去压缩列宽或缩小拼音；先提示家长调小字号。
- **Don't** 让屏幕预览与打印结果有任何差异：打印样式里不出现缩放、阴影、点阵桌面。
