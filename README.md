# 介護記録AI支援システム

音声・画像・テキスト・ファイルから介護関連の帳票を自動生成するNext.jsアプリケーションです。

## 機能

- **音声入力**: マイクで録音し、Whisper APIで自動文字起こし
- **画像入力**: 手書きメモやホワイトボードの写真からOCRでテキスト抽出（GPT-4o Vision）
- **ファイル入力**: PDF・Word・テキストファイルからテキスト抽出
- **テキスト入力**: 直接テキストを入力
- **AI分析**: GPT-4oが入力内容を帳票の各項目に自動振り分け
- **帳票出力**: Excel・Word形式でダウンロード

## 対応帳票

1. ケアプラン モニタリング記録 (Excel)
2. サービス担当者会議 議事録 (Excel / Word)
3. 社内会議 議事録 (Word / Excel)
4. サービス手順書 (Word)

## セットアップ

### 1. 依存パッケージのインストール

```bash
pnpm install
```

### 2. 環境変数の設定

`.env.local` ファイルを編集し、OpenAI APIキーを設定します：

```
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx
```

OpenAI APIキーは https://platform.openai.com/api-keys で取得できます。

### 3. 開発サーバーの起動

```bash
pnpm dev
```

ブラウザで http://localhost:3000 を開きます。

## 使い方

1. **帳票を選択**: トップページで作成したい書類の種類を選びます
2. **情報を入力**: 音声・画像・ファイル・テキストのいずれかで情報を入力します（複数組み合わせ可能）
3. **確認・修正**: 入力内容を確認し、必要に応じて修正します
4. **AIで分析**: AIが自動的に帳票の各項目に情報を振り分けます
5. **ダウンロード**: 結果を確認・修正してExcelまたはWordでダウンロードします

## 技術スタック

- **フレームワーク**: Next.js (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS v4
- **AI**: OpenAI API (GPT-4o, Whisper)
- **Excel生成**: ExcelJS
- **Word生成**: docx
- **PDF読み取り**: pdfjs-dist
- **Word読み取り**: mammoth

## ビルド

```bash
pnpm build
```

## 注意事項

- OpenAI APIの利用には料金が発生します
- 音声ファイルは20MB以下に制限されています
- 個人情報を含む記録を扱う場合は、適切なセキュリティ対策を講じてください
