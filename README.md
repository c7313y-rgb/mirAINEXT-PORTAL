# 副担任mirAI NEXT｜ストラクチャー

> **C-02 Integration Application / Education OS Core**
> 教育OS『副担任mirAI NEXT』の統合UI・API Hub・LOOP DATA を司る、本番品質のデモアプリケーション。

---

## 🎯 概要

キャリアナビ（C-01）、カリキュラム生成（C-03）、分析統計データ共有（D-01）、品質保証レイヤー（QA-01）を **ひとつのコックピット** に統合した教育OSの中核デモアプリです。

- **実務で収集・分析したデータ** を統計データとして一元表示
- **人気カリキュラムTOP** と **VOC（生徒・教員・企業の声）** がリアルタイム更新
- **本番さながらの使用感** と直感的なUI/UX
- **GitHub Pages** に即時公開可能な静的サイト構成

---

## 📦 ファイル構成

```
mirai-next-structure/
├── index.html          ← メインページ（統合ダッシュボード）
├── style.css           ← デザインシステム（White × Blue Gradient）
├── app.js              ← Chart.js / VOC / KPI / ヒートマップ等のロジック
├── README.md           ← このファイル
└── assets/
    └── images/
        ├── hero.webp                ← ヒーロー背景
        ├── curri-manufacturing.webp ← 製造×情報Ⅱ
        ├── curri-medical.webp       ← 医療×生物
        ├── curri-agri.webp          ← 農業×探究
        ├── curri-fintech.webp       ← 金融×数学
        ├── curri-aerospace.webp     ← 航空宇宙×物理
        ├── curri-game.webp          ← ゲーム×美術
        ├── voc-student.webp         ← 生徒アバター
        ├── voc-teacher.webp         ← 教員アバター
        └── voc-company.webp         ← 企業担当アバター
```

---

## ✨ 主な機能

| セクション | 内容 |
|---|---|
| **Hero / LOOP DATA** | リアルタイム稼働カウンタ・LOOP DATA循環アニメーション |
| **KPIダッシュボード** | アクティブ生徒数 / 効果スコア / 関心度 / 育成貢献度（カウントアップ＋スパークライン） |
| **受講指標トレンド** | 効果・関心度・育成貢献度の12週推移（Chart.js Line） |
| **業種別関心度** | 10業種の関心度分布（Doughnut） |
| **🔥 人気カリキュラム TOP6** | ★評価・受講者数・成長率付きカード |
| **業種 × 教科 ヒートマップ** | 10業種 × 8教科の関心度マトリクス |
| **💬 VOC リアルタイムフィード** | 生徒・教員・企業の声が自動更新 |
| **🎯 キャリアナビ統計** | 職種適性分布（C-01連携） |
| **📚 カリキュラム効果 × 関心度** | 散布図（C-03連携） |
| **📤 D-01 データ共有** | 教育委員会 / 高大連携レポート出力UI |
| **🛡 QA-01 品質保証** | カリキュラム制作委員会 4カラム カンバン |
| **🔗 連携アプリ** | キャリアナビ / Curriculum / 担任DX への直接導線 |

---

## 🎨 デザインシステム

- **配色**: ホワイト基調 × ブルーグラデ（クリーン・SaaS標準）
  - Primary `#2563ff` / Secondary `#7c5cff` / Accent Coral `#ff6b6b`
- **タイポグラフィ**: Hiragino Kaku Gothic ProN / Yu Gothic UI
- **アイコン**: [Feather Icons](https://feathericons.com/) (CDN)
- **チャート**: [Chart.js 4.x](https://www.chartjs.org/) (CDN)
- **レスポンシブ**: 880px / 1200px ブレークポイント対応

---

## 🚀 GitHub Pages 公開手順

1. このフォルダ全体を GitHub リポジトリにプッシュ
   ```bash
   git init
   git add .
   git commit -m "Initial: mirAI NEXT Structure"
   git branch -M main
   git remote add origin https://github.com/<USER>/<REPO>.git
   git push -u origin main
   ```
2. リポジトリの **Settings → Pages → Branch: main / (root)** を選択して保存
3. 数十秒後に `https://<USER>.github.io/<REPO>/` で公開完了

---

## 🔗 連携アプリ（既存）

| アプリ | 役割 | URL |
|---|---|---|
| 副担任mirAI キャリアナビ (C-01) | 生徒・教員向け進路相談 | https://c7313y-rgb.github.io/mirAI-NEXT/ |
| mirAI Curriculum 生成 (C-03) | カリキュラム共創 | https://c7313y-rgb.github.io/mirAINEXT-curriculum/ |
| 副担任mirAI 担任DX | 教員DX | https://c7313y-rgb.github.io/mirAI-NEXT-DX/ |

---

## 📜 SPEC

- **SPEC v1.0**
- API Hub Active / LOOP DATA Synced
- 個人情報保護法 準拠（D-01 統計データはすべて匿名化）

---

© Education OS / 副担任mirAI NEXT  Integration Application Demo
