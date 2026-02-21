#!/bin/bash
# push-to-github.sh - Helper script to push NeuroTrade to GitHub

# Instructions:
# 1. Go to https://github.com/new
# 2. Name it "neurotrade-defi"
# 3. Make it Public
# 4. Click "Create repository"
# 5. Run: bash push-to-github.sh

echo "🚀 Pushing NeuroTrade to GitHub..."

# Configure remote with token
REMOTE_URL="https://Adedamolajoke:$GITHUB_TOKEN@github.com/Adedamolajoke/neurotrade-defi.git"

git remote remove origin 2>/dev/null
git remote add origin "$REMOTE_URL"
git branch -M main
git push -u origin main --force

echo "✅ Done! Repository pushed to https://github.com/Adedamolajoke/neurotrade-defi"