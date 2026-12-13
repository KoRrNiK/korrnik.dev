#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

if [[ -f .env.deploy ]]; then
	set -a
	source .env.deploy
	set +a
fi

: "${DEPLOY_HOST:?set DEPLOY_HOST in .env.deploy (see .env.deploy.example)}"
: "${DEPLOY_ROOT:?set DEPLOY_ROOT in .env.deploy (see .env.deploy.example)}"
if [[ ! $DEPLOY_ROOT =~ ^/[A-Za-z0-9._/-]+/[A-Za-z0-9._-]+$ ]]; then
	echo "DEPLOY_ROOT must be an absolute path like /var/www/site, got: $DEPLOY_ROOT" >&2
	exit 1
fi

npm run build
tar -C dist -cf - . | ssh "$DEPLOY_HOST" "set -e
	root='$DEPLOY_ROOT'
	rm -rf \"\$root.new\" && mkdir -p \"\$root.new\" && tar -C \"\$root.new\" -xf -
	chmod -R a+rX \"\$root.new\"
	rm -rf \"\$root.old\"
	if [ -d \"\$root\" ]; then mv \"\$root\" \"\$root.old\"; fi
	mv \"\$root.new\" \"\$root\""
echo "deployed to $DEPLOY_HOST:$DEPLOY_ROOT"
