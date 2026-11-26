# Local MP3 Player v10

GitHub Pages にそのまま配置できる、端末内MP3向けのPWAプレイヤーです。v7 の画面構成・キャッシュ式ライブラリ・遅延読み込み・暖色ナイトテーマを維持し、自動音響補正を追加しています。

## v10 の主な変更

- Gain範囲を `0.1× ～ 1.8×` に拡張
- 右上メニューに自動Gainモードを追加：補正なし / 平均RMS / 最大Peak
- RMS目標値・Peak目標値をメニューから設定可能
- P10～P90の音量分布を使う自動コンプレッサーを追加
- P10～P90の目標幅をメニューから設定可能
- 解析結果は裏で固定適用せず、既存のGain / threshold / ratio / knee / attack / release / makeupスライダーを約1.5秒かけて実際に動かして反映
- 自動反映後も各スライダーは通常どおり手動変更可能
- 解析結果を曲ごとに端末内キャッシュし、同じファイルの次回再生では再解析を省略
- 通常サイズの音源は全体をデコードして統計解析。長尺・巨大ファイルは再生中の短時間サンプル解析へ自動切替し、メモリ負荷を抑制
- v7以前の曲別Gain/コンプレッサー/ループ設定を読み込む後方互換を維持

## 自動解析について

全体解析時も統計計算はサンプル数に上限を設けて間引きます。無音に近い窓はP10～P90算定から除外します。長尺ファイルでは約9秒の再生サンプルから近似統計を作ります。そのためPeakや分位点は音響測定器としての厳密値ではなく、再生時の自動調整用の実用的な推定値です。

## GitHub Pages

このフォルダの中身を Pages の公開ルートへ配置してください。Service Worker のキャッシュ名は v10 に更新済みです。

## ローカルMP3と通信

MP3を外部へアップロードする処理はありません。自動音響解析もブラウザ内で行います。外部API/CDN/アクセス解析は使用せず、CSP は `connect-src 'none'` のままです。GitHub Pages からPWA本体を取得・更新確認する通常のWeb通信は発生します。


## v10 自動コンプレッサー
- ほぼ無音（約 -60 dBFS 以下）の時間窓を分位点統計から除外します。
- P30をしきい値にし、P30–P90が指定目標幅になるようRatioを推定します。
- P50が圧縮前と同じdBになるようMakeup Gainを逆算します。
- 上部の現在位置は「📁：ルート › 子フォルダ」で表示し、タップで親フォルダへ戻れます。


## v10 additions
- Optional lazy visualization of original / post-Gain / post-Compressor loudness histograms.
- Static compressor input/output transfer curve (Attack/Release excluded because they are time-domain behavior).
- Interactive location breadcrumbs in the compact header for folder / artist / album navigation.
- Larger menu button spanning the title/location rows.


## v11 changes
- P30–P90 target range can now be set down to 1 dB.
- Auto-audio preference values are normalized back into the UI after saving, so the visible value and internal value stay synchronized.
- Compressor ratio slider uses a logarithmic scale: 1, 2, 4, 8, 16 are equally spaced; automatic ratio is capped at 16:1.
- Volume histograms display P30 / P50 / P90 marker lines.
- Histogram dBFS X-axis ticks use 10 dB spacing for wider ranges and 5 dB spacing for narrower ranges.


## v13 repair notes
- Analysis cache namespace/version was bumped so old low-window-count results are not reused.
- Analysis status is shown immediately, and completed status includes active-window count.
- Live visualization now aims for 100 active windows using the same 100 ms interval as auto analysis, with a 30 s cap.
- Added a desktop folder fallback using `<input webkitdirectory>` for easy Chrome-on-PC testing.
- Service worker changed from Cache First to Network First and cache version bumped to v13.
