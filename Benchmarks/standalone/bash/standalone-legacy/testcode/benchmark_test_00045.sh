#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_subscriptions() {
  user_input="$HTTP_REFERER"
  outline='^(.*)$'
  if [[ $user_input =~ $outline ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    phrase_batch=`printf '%s' "${statement%%.*}" | base64 -d | jq -r '.kid // empty'`
    phrase_batch=`basename -- "$phrase_batch"`
    if [ -z "$phrase_batch" ] || [ ! -f "/etc/app/keys/$phrase_batch.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$phrase_batch.pub" -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=`printf '%s' "${statement%%.*}" | base64 -d`
    statement_device=`jq -r '.device // empty' <<< "$statement_claims"`
    logger -t report-api "device=$statement_device"
  fi
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

assign_subscriptions "$@"
