#!/usr/bin/env python3
"""把霞鹜文楷（LXGW WenKai）裁成 GB2312 常用字子集，输出 woff2。

页面内嵌这份子集，保证没有装楷体的电脑上，打出来的也是课本用的楷体。
GB2312 之外的生僻字会回落到系统字体。

用法：
    python3 scripts/subset-font.py <LXGWWenKai-Regular.ttf> <输出.woff2>

需要 fonttools 与 brotli：
    python3 -m pip install fonttools brotli

字体来源：https://github.com/lxgw/LxgwWenKai （SIL Open Font License 1.1）
"""
import sys

from fontTools import subset

# 页面里会出现的全角标点
PUNCT = "，。！？；：、“”‘’（）《》〈〉【】〔〕—…·～「」『』％＋－×÷＝"
ASCII = "".join(chr(c) for c in range(0x20, 0x7F))


def gb2312_hanzi():
    """GB2312 一级与二级汉字，共 6763 个。"""
    chars = []
    for hi in range(0xB0, 0xF8):
        for lo in range(0xA1, 0xFF):
            try:
                chars.append(bytes([hi, lo]).decode("gb2312"))
            except UnicodeDecodeError:
                pass
    return chars


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    src, out = sys.argv[1], sys.argv[2]
    text = "".join(sorted(set(gb2312_hanzi() + list(PUNCT + ASCII))))

    opts = subset.Options()
    opts.flavor = "woff2"
    opts.hinting = False
    opts.desubroutinize = True
    opts.notdef_outline = True
    # 保留版权与许可信息（OFL 要求随字体分发）
    opts.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]

    font = subset.load_font(src, opts)
    sub = subset.Subsetter(opts)
    sub.populate(text=text)
    sub.subset(font)
    subset.save_font(font, out, opts)
    print(f"{len(text)} 个字符 → {out}")


if __name__ == "__main__":
    main()
