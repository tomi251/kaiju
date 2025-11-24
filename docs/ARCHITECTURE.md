# ARCHITECTURE

## 1. 概要
- 怪獣テーマのWebアプリ（個人学習用）
- 目標：アプリ自体はシンプル、ただし Next.js・AWSサーバレス・Docker など複数の技術要素を積極的に導入する

## 2. フロントエンド
- Next.js（App Router）+ TypeScript
- UI: Tailwind CSS または Chakra UI
- 構成案: マーケティングページ＋認証必須のダッシュボード（怪獣生成・図鑑）
- Server Actions や Edge Runtime など「最新感」のある機能を活用

## 3. 認証
- Amazon Cognito（Hosted UI + JWT）
- SSRルートやAPI呼び出しでCognitoトークンを検証
- 保護ルート用に Next.js Middleware を活用
- MFAは拡張項目として後回し（まずは通常ログインを優先）

## 4. バックエンド / API
- REST: AWS API Gateway + Lambda (Node.js/TypeScript)
- LambdaはDockerイメージとしてパッケージ（再現性＆モダン構築アピール）
- 怪獣CRUD、AI説明生成（Bedrock/OpenAI連携を必須）、ユーザープロフィールなどを担当

## 5. データ層
- Amazon DynamoDB を怪獣エンティティの保存に利用
- 必要に応じてセカンダリインデックス（検索/ソート用）
- Bedrock / OpenAI API で説明文を生成 → DynamoDB `lore` に必ず保存
- S3でメディア（画像など）を管理する案は後回し（将来の拡張として検討）

## 6. インフラ / DevOps
- IaC: AWS CDK (TypeScript) で Cognito、API Gateway、Lambda、DynamoDB、S3、CloudFront を定義
- フロントはDocker化して AWS App Runner または ECS Fargate にデプロイ
- CI/CD: GitHub Actions → lint/test/build → Docker push → `cdk deploy`
- ローカル開発: Docker Compose + LocalStack でAWSサービスをモック

## 7. 観測性
- CloudWatch Logs + X-Ray を必須とし、OpenSearch連携は拡張項目（後回し）

## 8. 非機能要件
- セキュリティ: JWT検証、最小権限IAM
- スケーラビリティ: サーバレス構成で自動スケール
- ドキュメント: AGENTS.md から本書を参照することで技術方針を共有

## 9. データモデル

### Kaiju（怪獣エンティティ）
- `id` (PK, string) — `KAJU#<uuid>` 形式の主キー。エンティティ一意識別子。
- `ownerId` (string) — 所有ユーザーの Cognito `sub`。GSIのパーティションキーとしても利用。
- `name` (string, required, ≤32) — 怪獣名。
- `element` (enum string) — 火炎/冷気/雷霆など属性。
- `size` (enum string) — 小型/中型/大型/超大型/超弩級。
- `temper` (string, ≤32) — 性格・気質。
- `signatureMove` (string, ≤64) — 必殺技。
- `lore` (string) — AIなどで生成した設定文。
- `imageUrl` (string, optional) — 画像のS3 URL。
- `createdAt` (ISO8601 string) — 作成日時。
- インデックス: GSI1（PK=`ownerId`, SK=`createdAt`）でユーザー別の履歴を取得。

#### サンプル JSON（Kaiju）
```json
{
  "id": "KAJU#f1a2b3",
  "ownerId": "USER#123",
  "name": "メガドン",
  "element": "雷霆",
  "size": "超大型",
  "temper": "荒ぶる",
  "signatureMove": "雷禍の奔流",
  "lore": "天を裂く雷鳴とともに現れる…",
  "imageUrl": "https://s3.amazonaws.com/.../megadon.png",
  "createdAt": "2024-02-12T10:15:00Z"
}
```

### UserProfile（ユーザー設定）
- `userId` (PK, string) — Cognito `sub` を利用。
- `displayName` (string) — 表示名。
- `role` (enum: `user`/`admin`) — 権限。
- `joinedAt` (ISO8601 string) — 登録日時。

#### サンプル JSON（UserProfile）
```json
{
  "userId": "USER#123",
  "displayName": "KaijuMaster",
  "role": "user",
  "joinedAt": "2024-02-01T09:00:00Z"
}
```

### BattleLog（バトル履歴）
- `id` (PK, string) — `BATTLE#<uuid>` 形式。
- `kaijuId` (string) — 対象怪獣ID。
- `opponent` (string) — 対戦相手名。
- `result` (enum: win/lose/draw) — 勝敗。
- `notes` (string) — メモ。
- `createdAt` (ISO8601 string) — 記録日時。

#### サンプル JSON（BattleLog）
```json
{
  "id": "BATTLE#789",
  "kaijuId": "KAJU#f1a2b3",
  "opponent": "サンダージャック",
  "result": "win",
  "notes": "雷禍の奔流で圧勝",
  "createdAt": "2024-02-15T12:30:00Z"
}
```

## 10. API仕様

### 認証について
- すべてのAPIは Amazon Cognito のJWT（アクセストークン）を `Authorization: Bearer <token>` ヘッダーに付与して呼び出す。
- Lambda側ではAPI Gatewayが付与する `requestContext.authorizer.claims.sub` から `userId` を取得し、アクセス制御に利用する。

### エンドポイント一覧（Base: `/api`）
1. `GET /kaiju`
   - ログインユーザーの怪獣一覧を取得。最新順。
   - レスポンス: `{ "items": Kaiju[] }`

2. `POST /kaiju`
   - リクエスト: `{ name, element, size, temper, signatureMove }`
   - Bedrock/OpenAIで `lore` を生成し、DynamoDBへ保存してから作成結果を返す。

3. `DELETE /kaiju/{id}`
   - 所有者のみ削除可。バトルログは残す。

4. `POST /battle`
   - リクエスト: `{ kaijuId, opponentId?, opponentName? }`
   - 属性相性 + 乱数で勝敗を判定し、BattleLogへ保存。
   - レスポンス: `{ "result": "win|lose|draw", "log": BattleLog }`

5. `GET /battle`
   - クエリ: `kaijuId`（任意）。指定時はその怪獣のログのみ。
   - レスポンス: `{ "items": BattleLog[] }`

6. `GET /profile`
   - UserProfile を取得。

7. `PUT /profile`
   - リクエスト: `{ displayName }` 等。認証済みユーザーのプロフィール更新。

※ すべてのエンドポイントはCognito認証を必須とする。未ログイン時は401を返す。

## 11. 画面フロー
1. **Landing Page (`/`)**
   - 怪獣アプリの紹介、技術スタックの説明、ログインCTA。
   - ログイン済みユーザーは自動的に `/dashboard` へリダイレクト。
2. **認証ページ**
   - Cognito Hosted UI を利用。ログイン/サインアップ完了後は `/dashboard` に戻す。
3. **Dashboard (`/dashboard`)**
   - 認証必須。ユーザー情報サマリ、ナビゲーション（図鑑 / バトル / 設定）。
4. **図鑑 (`/dashboard/kaiju`)**
   - 怪獣カード一覧表示、「召喚」ボタンでモーダルを開きパラメータ入力。
   - 保存時にAI説明生成 → DynamoDBへ登録 → 一覧更新。削除ボタンで怪獣を除去。
5. **バトル (`/dashboard/battle`)**
   - 自分の怪獣を選択し、対戦相手（他ユーザー or NPC）を選んでバトル開始。
   - 結果表示後、BattleLog一覧を更新。
6. **設定 (`/dashboard/settings`)**
   - displayNameなどUserProfile更新、ログアウト操作。

## 12. AI説明生成
- 使用サービス: AWS Bedrock（例: Claude Instant, Titan Text）を優先。利用不能時のフォールバックとしてOpenAI GPT-4/3.5 Turboを検討。
- プロンプト方針: 名前・属性・サイズ・性格・必殺技を入力し、「100文字前後の日本語紹介文」「公序良俗に反しない表現」「1段落のみ」で出力するよう指示。
- 失敗時: APIエラーやタイムアウト発生時は固定テンプレ文を `lore` に保存し、CloudWatchにエラーを記録。
- レート制御: 1ユーザーにつき1分あたり3回までの生成を目安に、API Gatewayまたはアプリ側で制限。
- 実装ポイント: Lambda内でAI API呼び出し→レスポンス整形→DynamoDB `lore` 更新。テキストは200文字以内にトリム。

## 13. CI/CDフロー
- ブランチ: `main`（安定）と `feature/*`（開発）。PR経由で `main` へ統合。
- GitHub Actionsワークフロー例:
  1. **Lint & Test**: `pnpm install`, `pnpm lint`, `pnpm test`。
  2. **Build**: Next.js `pnpm build`、Lambda `pnpm build:lambda`、Dockerイメージ（frontend/lambda）をビルドしECRへpush。
  3. **Deploy** (mainのみ): `aws-actions/configure-aws-credentials` → `cdk synth` / `cdk deploy --require-approval never` でCognito/API Gateway/Lambda/Dynamo等を更新。App Runner/ECSへ新イメージを反映。
- 環境: `dev`（mainマージ時自動デプロイ）、`prod`（タグ or 手動承認でデプロイ）を想定。
- 通知: 今後の対応としてSlack/Email連携を検討。

## 14. ローカル開発環境
- 必要ツール: Docker Desktop/Podman、Node.js 18+、pnpm。
- devcontainer（任意）: `.devcontainer` フォルダでVS Code Remote Containersによる統一環境を提供。
- Docker Compose例:
  - `frontend`: Next.js (App Router) の `pnpm dev` をホスト3000番で公開。
  - `lambda`: ローカルモックAPI（Express/SST devなど）を起動。
  - `localstack`: Cognito/DynamoDB/API Gateway を模擬。
  - `dynamodb-admin` (任意): テーブル確認用UI。
- 実行手順: `pnpm install` → `docker compose up -d` → `pnpm dev`。
- 環境変数: フロント (`.env.local`)、Lambda (`.env`) に分け、LocalStack接続情報・Bedrockエンドポイント等を定義。
- データ初期化: `scripts/seed-dynamo.ts` 等でダミー怪獣データを投入。
- テスト: `pnpm test` はローカルDynamo(LocalStack)を使う設定。E2EはPlaywrightで実行可能。
