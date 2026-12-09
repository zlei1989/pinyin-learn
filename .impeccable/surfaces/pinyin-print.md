# 拼音小字帖 · 打印页

## Scope and mode

- 范围：整个应用，一个页面。左侧工具栏 + 右侧 A4 预览。
- 访客模式：Operate。家长来完成任务：把诗词变成一张能打印的纸。

## Audience and job

- 受众：家长（操作者）；5 岁的女儿（纸的使用者）。
- 任务：粘贴或选一首诗 → 看到带声调的拼音与汉字上下对齐 → 打印到 A4。
- 内容：经典古诗为主，任意中文段落也可。
- 约束：浏览器原生打印；离线可用；文本不上传；家用彩色打印机。

## Chosen direction and memorable moment

剪纸窗花。工具是一张剪开的红纸，孩子拿到的白纸上只留一枚小小的团花。
记忆点：换诗时，页眉的团花像折纸剪开再展开一样出现一次。

## Direction contract

THESIS: 工具是一张剪开的红纸，孩子拿到的白纸上只留一枚小小的团花；拒绝"白底工具加一个强调色"的品类默认。

OWN-WORLD: 朱红纸（#C8102E）的侧栏，控件是纸上镂空的窗口，露出宣纸白（#FFFDF8），文字用墨黑（#1C1A17）。四个声调用套色剪纸的四层彩纸：红、杏黄、石绿、靛蓝。密度疏朗，标题用楷体。纸张边缘是月牙纹剪口。

STORY: 家长选一首诗或粘贴文字 → 右侧白纸上立刻出现带声调的拼音，汉字落在田字格里 → 点打印，拿到一张可以直接给孩子的纸。

FIRST VIEWPORT: 左栏朱红纸，约 380px，自上而下是品牌、诗词输入与预设、标题与作者、字号、汉字与拼音的显示方式、辅助开关；右栏暖色桌面上摆着整张 A4 预览，页眉正中一枚红色团花，标题带拼音，下面是诗行；右上角是墨黑底的打印按钮。

FORM: 剪纸窗花，我自列 7 个方向中的第 6 个（降级抽签，无挑战者），seed:32a3c42e73fc9391。

SIGNATURE: 页眉团花。选诗或改字时，它从中间折线向两侧展开一次；纸面其余部分不动。

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Unresolved decisions

- 产品名「拼音小字帖」为暂定，用户未确认。
- 汉字字体依赖系统楷体；本机有 Kaiti SC，Windows 上回落到 KaiTi。
- 团花是代码生成的对称几何图形，不是位图素材。
