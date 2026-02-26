#!/usr/bin/env bash
set -euo pipefail

BACKEND_DIR="backend/notes-backend"
FRONTEND_DIR="frontend/notes-frontend"
DB_PORT="3307"

echo "==> Checking dependencies..."
command -v docker >/dev/null || { echo "Missing docker"; exit 1; }
command -v docker compose >/dev/null || { echo "Missing docker compose"; exit 1; }
command -v nc >/dev/null || { echo "Missing netcat (nc). macOS: brew install netcat"; exit 1; }
command -v mvn >/dev/null || { echo "Missing Maven (mvn)"; exit 1; }
command -v npm >/dev/null || { echo "Missing npm"; exit 1; }

echo "==> Starting MySQL (Docker) on port ${DB_PORT}..."
docker compose up -d mysql

echo -n "==> Waiting for MySQL on localhost:${DB_PORT}"
for i in {1..60}; do
  if nc -z localhost "$DB_PORT"; then
    echo " OK"
    break
  fi
  echo -n "."
  sleep 1
  if [ "$i" -eq 60 ]; then
    echo " TIMEOUT"
    exit 1
  fi
done

echo "==> Installing frontend dependencies..."
( cd "$FRONTEND_DIR" && npm install )

echo "==> Starting backend + frontend..."
echo "Backend:  http://localhost:8080"
echo "Frontend: http://localhost:5173"
echo "Stop: CTRL+C"
echo "To stop DB: docker compose down"

cleanup() {
  echo "==> Stopping processes..."
  kill 0 || true
}
trap cleanup EXIT

( cd "$BACKEND_DIR" && mvn spring-boot:run ) &
( cd "$FRONTEND_DIR" && npm run dev ) &

wait
