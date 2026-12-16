# 動作原創錄音

原始檔保留：閃身步.m4a、浪子踢球.m4a、狗熊哆嗦毛.m4a。
遊戲載入 processed/dodge.wav、attack.wav、guard.wav；三者分別對應成功換道、成功啟動攻擊、成功啟動無敵。

處理：10ms RMS 音量偵測頭尾空白，保留開頭80ms與結尾120ms緩衝（不超過原檔），端點5ms淡入淡出；不刪中間停頓、不變速、不變聲。實際裁切位置見 processed/trim-report.json。
語音共用單一通道，技能優先於移動，快速連按不重疊；離開遊戲或暫停時停止。手機依瀏覽器規則，需先點擊畫面解鎖音效。

## 咔咔語音（2026-12-16）
咔咔使用 kaka/dodge.wav、attack.wav、guard.wav；原錄音保留於 kaka/original。試聽版經使用者要求直接接入，裁切位置見 trim-settings.json；44.1kHz 單聲道，loudnorm -18 LUFS／峰值 -2dB、端點淡化，不變速、不變聲。小錢原音檔與音量保持不變。
