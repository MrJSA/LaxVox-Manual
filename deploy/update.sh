#!/bin/sh
# Pulls the newest container image and restarts the LaxVox manual service.
# Usage (on the server): ./update.sh
set -eu
cd "$(dirname "$0")"

if command -v docker >/dev/null 2>&1; then
    docker compose pull
    docker compose up -d --remove-orphans
    docker image prune -f >/dev/null 2>&1 || true
    echo "LaxVox Manual updated (Docker):"
    docker compose ps
else
    podman pull ghcr.io/mrjsa/laxvox-manual:latest
    systemctl restart laxvox-manual
    echo "LaxVox Manual updated (Podman Quadlet):"
    systemctl status laxvox-manual --no-pager
fi
