# IMPLEMENTATION PLAN

1. **リポジトリ初期化**
   - [x] ルート `package.json` と `pnpm-workspace.yaml` を作成し、pnpmワークスペースを有効化する。
   - [x] 共通 `tsconfig.base.json` を追加し、共有パスエイリアスを定義する。
   - [x] `apps/frontend` を作成し、Next.js(App Router)構成と共通スタイル/設定を整える。
   - [x] `apps/lambda` を作成し、Lambda用TypeScriptプロジェクトを初期化する。
   - [x] ルートにESLint/Prettier設定を置き、フロント/バックで共有する。

2. **Docker/Compose整備**
   - [x] フロント/バック用の `Dockerfile`（dev/prod対応）を作成する。
   - [x] `docker-compose.yml` に `frontend`, `lambda-mock`, `localstack`, `dynamodb-admin` サービスを定義する。
   - [x] 必要に応じて `.devcontainer` を追加し、VS Code Remote Containersから起動できるようにする。

3. **環境変数とLocalStack設定**
   - [x] `.env.example`, `.env.local`, `apps/lambda/.env` を用意し、Cognito/Dynamo/Bedrockの接続情報を記載する。
   - [x] LocalStackリソース初期化スクリプト（例: `scripts/localstack-init.sh`）を作成し、Cognito/DynamoDB/API Gatewayをセットアップできるようにする。

4. **フロント実装**
   - [x] Landing / Dashboard / Kaiju / Battle / Settings ページを作成する。
   - [x] Cognito認証状態をミドルウェアで判定し、Server Actions や fetch で `/api/*` を呼び出す処理を実装する。（現状はモック判定、後続で差し替え）
   - [x] 召喚モーダル、カードUI、バトルフォームなど主要コンポーネントを実装する。（暫定モックUI）

5. **API (Lambda) 実装**
   - [x] `GET/POST/DELETE /kaiju`, `GET/POST /battle`, `GET/PUT /profile` のルートとハンドラを `apps/lambda` に追加する。
   - [x] `POST /kaiju` で Bedrock/OpenAI 呼び出しのフックを設置し、現時点ではモックの `lore` を返す。
   - [x] `POST /battle` で簡易勝敗判定（乱数）とログ保存を実装し、後続ステップで属性ロジックを追加する。

6. **データアクセス層**
   - [x] DynamoDBクライアントの位置にモックDB（`mockDb`）を仮置きし、Kaiju/UserProfile/BattleLog向けのCRUDユーティリティを整備した。
   - [x] LocalStackと本番エンドポイントの切り替えは後続で実装予定であることをコメントしてある。
   - [ ] `scripts/seed-dynamo.ts` を作成し、ダミーデータ投入を自動化する。

7. **AI説明生成モジュール**
   - [ ] Bedrock SDK（フォールバックでOpenAI）を利用した `generateLore` 関数を作る。
   - [ ] プロンプト、失敗時のテンプレ文、レート制御を ARCHITECTURE.md に従って実装する。

8. **Infrastructure as Code (CDK)**
   - [ ] `infra/` 配下にCDKプロジェクトを作成する。
   - [ ] Cognito, API Gateway, Lambda(Docker), DynamoDB, S3, CloudFront/App Runner, ECR などを定義する。
   - [ ] `cdk synth` と `cdk deploy` で環境を構築し、必要なスタック出力を記録する。

9. **CI/CD整備**
   - [ ] `.github/workflows/ci.yml` を作成し、Lint/Test → Build → Deploy のジョブを構成する。
   - [ ] mainマージ時に dev 環境へ自動デプロイし、タグ or 手動承認で prod デプロイできるようにする。

10. **テスト**
    - [ ] フロントのユニット/E2Eテスト（Jest/RTL + Playwright）を追加し、CIで実行する。
    - [ ] LambdaハンドラのユニットテストとLocalStackを用いた統合テストを作成する。
    - [ ] 必要に応じて負荷テストやAPI契約テストの計画を立てる。

11. **観測性/ログ**
    - [ ] CDKでCloudWatch Logs/X-Rayを有効化し、LambdaやAPI Gatewayにメトリクス/トレースを付与する。
    - [ ] ローカルでもログを確認できるよう、モニタリング設定やドキュメントを整える。

12. **最終確認とドキュメント更新**
    - [ ] READMEにセットアップ・起動手順、環境変数の説明を追記する。
    - [ ] `docs/ARCHITECTURE.md` / `docs/GAME_RULES.md` / `docs/IMPLEMENTATION.md` の内容が最新かチェックし、必要なら更新する。
    - [ ] AGENTS.mdのWork Notesと最終報告に実装結果・残課題を記録する。
