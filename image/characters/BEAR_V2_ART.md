# 狗熊哆嗦毛素材修訂 2026-12-17

工具：內建 image_gen。保留所有舊版。此文件記錄美術交付，不代表遊戲整合已驗收。

## 交付
- characters/bear-reference-xiaoqian-v2.png：1536×1024，4×2。
- characters/bear-reference-kaka-v2.png：1536×1024，4×2。
- costumes/bear-reference-magic.png：1247×1261，4×4。
- costumes/bear-reference-sunshine.png：1262×1246，4×4。
兩套服裝上8格小錢、下8格咔咔。四檔角落實測alpha=0；透明底RGB於檢視器呈棕色或彩色不能直接當成不透明底。工程需量測完整alpha及逐格bounds，預設小錢張臂指尖跨均分格線，不能直接按均格裁切。

## 幀序與檢查
每角色8格：ready,leftcross,leftopen,center,rightcross,rightopen,gather,recover。第2格與第5格 raised shoe 左右相反，kaka-v2已修正舊版同向錯誤。檢視兩角色預設與兩套32格：帽子、衣物隨身體轉動，兩腿與鞋方向無明顯反折，咔咔裙擺遮蔽完整。遊戲3秒序列、腳點與縮放由工程測量整合，未宣稱精確動捕還原。

## 生成提示詞記錄
預設小錢：Edit existing 4 columns x 2 rows eight-frame rear-view game sprite sheet. Preserve all eight poses, layout, identity, clothes, bag, hands, shoes, scale. Remove backdrop completely to true alpha=0 transparency; opaque character pixels, clean edges. Lower-left cross-step remains opposite upper second pose. No shadows, labels, floor.
預設咔咔：Change only lower-left fifth pose crossed leg to opposite upper second cell: raised shoe screen LEFT and planted shoe screen RIGHT. Preserve white blouse plaid cuffs, modest plaid skirt, two braids, seven other poses. True transparent background; correct hip-knee-ankle alignment.
兩套服裝：Create transparent 4 columns x 4 rows atlas exactly16 full-body rear-view sprites. Top8 poses from boy v2, bottom8 from girl v2. Order ready,leftcross,leftopen,center,rightcross,rightopen,gather,recover. Wear corresponding original costume atlas naturally in every pose. Magic: black top hats red ribbon, tailored black/gold jackets, boy navy shorts star bag, girl plaid skirt braids. Sunshine: yellow bucket hats and hoodies, boy navy shorts star bag, girl plaid skirt braids, cube charm. Same scale and row baseline, correct anatomy, complete modest skirt coverage, no text/grid/shadows, true alpha transparency.
