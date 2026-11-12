# 字形對照資料

- 繁簡對照及日本常用／人名用漢字範圍取自 [Unicode Unihan 17.0.0](https://www.unicode.org/Public/17.0.0/ucd/Unihan.zip)，適用 [Unicode License V3](character_forms_unicode_license.txt)。
- 日本新舊字體及臺灣慣用字形對照取自 OpenCC 的 [JPShinjitaiCharacters](https://github.com/BYVoid/OpenCC/blob/master/data/dictionary/JPShinjitaiCharacters.txt) 和 [TWVariants](https://github.com/BYVoid/OpenCC/blob/master/data/dictionary/TWVariants.txt)，適用 [Apache License 2.0](character_forms_opencc_license.txt)。
- 使用 [Noto Serif CJK](https://github.com/notofonts/noto-cjk/tree/main/Serif) 的 TC、SC 和 JP 字型比較字形。同碼比對涵蓋《通用規範漢字表》及日本的常用、人名用漢字。簡體字形只在筆畫有明顯差異時增列。對照表仍保留可查詢的簡體碼位。不同繁體字共用同一簡體字時，各自保有字卡。

更新資料時，用 Python 3.10 或以上版本（需 Pillow 和 fontTools）執行：

```text
python scripts/build-character-forms.py --unihan Unihan.zip --jp JPShinjitaiCharacters.txt --tw TWVariants.txt --font-tc NotoSerifTC-VF.ttf --font-sc NotoSerifSC-VF.ttf --font-jp NotoSerifJP-VF.ttf
```

本版使用 OpenCC 字表的 SHA-256 值分別為 `12cec7250b873ef52b36d8f92218d4f92c0aaf5d8cd7c58fe42d9785bdcdc43a` 和 `245b94eb5842957e735dd44b7e7d4ff469a3643126cc8fa511adda5281e9cb86`。字型比對使用 Noto Serif CJK 2.02 的 Windows 可變字型。
