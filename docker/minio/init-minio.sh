#!/bin/sh
set -e

DATA_DIR=/data
BUCKET=my-bucket
HOST_FILE_DIR=/docker/minio/file   # docker-composeでマウントする

# MinIO 起動（バックグラウンド）
minio server "$DATA_DIR" --console-address ":9001" &
MINIO_PID=$!

# 起動待機
echo "Waiting for MinIO to be ready..."
until curl -s http://127.0.0.1:9000/minio/health/ready; do
    sleep 1
done

echo "MinIO is ready. Configuring bucket..."

# mc エイリアス設定
mc alias set local http://127.0.0.1:9000 minioadmin minioadmin

# バケット作成（存在しなければ）
mc mb --ignore-existing local/$BUCKET

# バケットを public に設定
mc policy set public local/$BUCKET

# ファイルアップロード（毎回実行）
if [ -d "$HOST_FILE_DIR" ]; then
  echo "Uploading files from $HOST_FILE_DIR..."
  
  # 直下のファイル
  for f in "$HOST_FILE_DIR"/*; do
    if [ -f "$f" ]; then
      mc cp "$f" local/$BUCKET/
    fi
  done

  # サブディレクトリ
  for d in "$HOST_FILE_DIR"/*; do
    if [ -d "$d" ]; then
      dirname=$(basename "$d")
      mc cp --recursive "$d" local/$BUCKET/$dirname/
    fi
  done
fi

echo "Bucket $BUCKET is ready and files are uploaded!"

wait $MINIO_PID
