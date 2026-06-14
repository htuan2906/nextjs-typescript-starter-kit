#!/bin/bash
# Auto-setup script for Honeygain + EarnApp using browser signup

echo "=== Step 1: Register accounts ==="

# Read credentials from saved file if exists
if [ -f "$HOME/earnings-credentials.txt" ]; then
    source <(grep -E "^EMAIL=|^PASSWORD=" "$HOME/earnings-credentials.txt" 2>/dev/null)
fi

if [ -z "$EMAIL" ]; then
    TIMESTAMP=$(date +%s)
    RANDOM_STR=$(openssl rand -hex 4 2>/dev/null || echo "abcd")
    EMAIL="earner${TIMESTAMP}_${RANDOM_STR}@mailinator.com"
    PASSWORD="HoneyGain123!"
fi

echo "Email: $EMAIL"
echo "Password: $PASSWORD"

# Save credentials
cat > "$HOME/earnings-credentials.txt" << EOF
EMAIL=$EMAIL
PASSWORD=$PASSWORD
EOF

echo "=== Step 2: Create Honeygain account (signup via API/cURL) ==="

# Try Honeygain signup API
SIGNUP_RESULT=$(curl -s --max-time 15 \
  -X POST "https://dashboard.honeygain.com/api/v1/users" \
  -H "Content-Type: application/json" \
  -H "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" \
  -H "Origin: https://dashboard.honeygain.com" \
  -d "{\"email\":\"$EMAIL\",\"password\":\"$PASSWORD\",\"password_confirmation\":\"$PASSWORD\"}")

echo "Signup result: $SIGNUP_RESULT"

echo ""
echo "=== Step 3: Create EarnApp account ==="
EARNAPP_RESULT=$(curl -s --max-time 15 \
  -X POST "https://api.earnapp.com/v1/register" \
  -H "Content-Type: application/json" \
  -H "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" \
  -d "{\"email\":\"$EMAIL\",\"password\":\"$PASSWORD\"}")

echo "EarnApp signup: $EARNAPP_RESULT"

echo ""
echo "=== Step 4: Summary ==="
echo "Account: $EMAIL"
echo "Password: $PASSWORD"
echo "Check inbox: https://www.mailinator.com/v4/public/inboxes.jsp?to=$EMAIL"
echo ""
echo "After verifying email, you can install the apps by:"
echo "  Windows: Download from https://www.honeygain.com/download/"
echo "  Linux: sudo wget -qO- https://brightdata.com/static/earnapp/install.sh | bash"
echo ""
echo "Credentials saved to: $HOME/earnings-credentials.txt"