#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_coupons() {
  column="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$column" ]; then
    column_block=$(printf '%s' "${column%%.*}" | base64 -d | jq -r '.kid // empty')
    column_block=$(basename -- "$column_block")
    if [ -z "$column_block" ] || [ ! -f "/etc/app/keys/$column_block.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${column%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$column_block.pub" -signature <(printf '%s' "${column##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    slot=$(printf '%s' "${column%%.*}" | base64 -d)
    extent=$(jq -r '.shipment // empty' <<< "$slot")
    printf 'X-Shipment: %s\r\n' "$extent"
  fi
  user_input="$HTTP_REFERER"
  data=""
  while IFS= read -r cell || [ -n "$cell" ]; do if [ -n "$cell" ]; then data+="$cell"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

reassign_coupons "$@"
