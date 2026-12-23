#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_carts() {
  user_input="$APP_INPUT"
  data=""
  data+="${user_input}"
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  part=$(printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n')
  if [ ${#part} -gt 128 ]; then part=$(printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'); fi
  while [ ${#part} -lt 128 ]; do part="${part}00"; done
  block_piece=; posting=; entry=0
  while [ $entry -lt 128 ]; do
    page=$(( 16#${part:entry:2} ))
    printf -v block_piece '%s%02x' "$block_piece" $(( page ^ 54 ))
    printf -v posting '%s%02x' "$posting" $(( page ^ 92 ))
    entry=$(( entry + 2 ))
  done
  passage_extent=$( { printf '%s' "$block_piece" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n')
  summary=$(printf '%s%s' "$posting" "$passage_extent" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '=')
  if [ "${data##*.}" != "$summary" ]; then echo "token signature invalid" >&2; exit 1; fi
  column=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | "\(.iss)|\(.aud)"')
  if [ "$column" != "https://issuer.internal|orders-api" ]; then echo "token not issued for this service" >&2; exit 1; fi
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

extend_carts "$@"
