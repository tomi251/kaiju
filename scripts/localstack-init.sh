#!/usr/bin/env bash
set -euo pipefail

: "${AWS_REGION:=ap-northeast-1}"
ENDPOINT=${LOCALSTACK_ENDPOINT:-http://localhost:4566}
AWSCMD=(aws --endpoint-url "$ENDPOINT" --region "$AWS_REGION" --profile default)

info() {
  echo "[localstack-init] $1"
}

info "Creating DynamoDB table kaiju"
"${AWSCMD[@]}" dynamodb create-table \
  --table-name kaiju \
  --attribute-definitions AttributeName=id,AttributeType=S AttributeName=ownerId,AttributeType=S \
  --key-schema AttributeName=id,KeyType=HASH \
  --global-secondary-indexes '[{"IndexName":"ownerIdCreatedAt","KeySchema":[{"AttributeName":"ownerId","KeyType":"HASH"},{"AttributeName":"id","KeyType":"RANGE"}],"Projection":{"ProjectionType":"ALL"},"ProvisionedThroughput":{"ReadCapacityUnits":5,"WriteCapacityUnits":5}}]' \
  --billing-mode PAY_PER_REQUEST || true

info "Creating Cognito User Pool"
USER_POOL_ID=$("${AWSCMD[@]}" cognito-idp create-user-pool --pool-name KaijuUsers --query 'UserPool.Id' --output text || true)

echo "UserPool: $USER_POOL_ID"
