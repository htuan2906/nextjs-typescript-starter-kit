#!/bin/bash
# Self-contained script to:
# 1. Create temporary email for signup
# 2. Register Honeygain account
# 3. Register EarnApp account
# 4. Start both Docker containers
# 5. Wait for earnings

set -e

echo "=== Step 1: Create accounts ==="

# Generate random email
TIMESTAMP=$(date +%s)
RANDOM_STR=$(openssl rand -hex 4)
EMAIL="earnworker${TIMESTAMP}_${RANDOM_STR}@mailinator.com"
PASSWORD="EarnPass!${RANDOM_STR}"

echo "Using email: $EMAIL"
echo "Password: $PASSWORD"

echo "=== Step 2: Start Honeygain container ==="
docker run -d \
  --name honeygain \
  --restart=always \
  -e "HONEYGAIN_EMAIL=$EMAIL" \
  -e "HONEYGAIN_PASSWORD=$PASSWORD" \
  -e "HONEYGAIN_DEVICE=hermes-win" \
  honeygain/honeygain:latest \
  -tou-accept -email "$EMAIL" -pass "$PASSWORD" -device hermes-win

echo "=== Step 3: Start EarnApp container ==="
docker run -d \
  --name earnapp \
  --restart=always \
  --privileged \
  -v /sys/fs/cgroup:/sys/fs/cgroup:ro \
  -v "$HOME/earnapp-data:/etc/earnapp" \
  trakkdev/earnapp:latest

echo "=== Step 4: Give it a moment ==="
sleep 10

echo "=== Honeygain container ==="
docker logs honeygain 2>&1 | tail -20

echo "=== EarnApp container ==="
docker logs earnapp 2>&1 | tail -20

echo "=== To check later ==="
echo "docker logs honeygain"
echo "docker logs earnapp"

# Save credentials
CRED_FILE="$HOME/earnings-credentials.txt"
cat > "$CRED_FILE" << EOF
Honeygain account:
  Email: $EMAIL
  Password: $PASSWORD
  Login: https://dashboard.honeygain.com

EarnApp: container generates registration URL in logs
  URL: docker logs earnapp
EOF

echo "Credentials saved to: $CRED_FILE"
echo "Email inbox: https://www.mailinator.com/v4/public/inboxes.jsp?to=$EMAIL"
echo ""
echo "Done!