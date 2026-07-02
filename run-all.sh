#!/usr/bin/env bash
set -euo pipefail

# ============================================
# dcentralworld — Next.js app (dcentral federation)
# Deployed to Google Cloud Run
# ============================================

GCP_PROJECT="dcentralmind"
GCP_REGION="asia-south1"
GCP_SERVICE="dcentralworld"

CYAN='\033[0;36m'; BOLD='\033[1m'; NC='\033[0m'

print_header() {
  echo ""
  echo -e "${CYAN}${BOLD}◈ dcentralworld${NC}"
  echo -e "${CYAN}  A civilization, decentralized.${NC}"
  echo ""
}

case "${1:-}" in
  ""|dev)
    print_header
    npm install
    npm run dev
    ;;
  build)
    print_header
    npm install
    npm run build
    ;;
  deploy)
    print_header
    gcloud run deploy "$GCP_SERVICE" \
      --source . \
      --project "$GCP_PROJECT" \
      --region "$GCP_REGION" \
      --allow-unauthenticated
    ;;
  logs)
    gcloud run services logs read "$GCP_SERVICE" --project "$GCP_PROJECT" --region "$GCP_REGION" --limit 100
    ;;
  *)
    print_header
    echo "Usage: ./run-all.sh <dev|build|deploy|logs>"
    ;;
esac
