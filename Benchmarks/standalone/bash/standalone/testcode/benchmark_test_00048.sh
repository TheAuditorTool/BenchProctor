#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_claims() {
  receipt="${HTTP_X_CONSENT_RECEIPT:-}"
  if [ -n "$receipt" ]; then
    receipt_kid=$(printf '%s' "${receipt%%.*}" | base64 -d | jq -r '.kid // empty')
    receipt_kid=$(basename -- "$receipt_kid")
    if [ -z "$receipt_kid" ] || [ ! -f "/etc/app/keys/$receipt_kid.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${receipt%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$receipt_kid.pub" -signature <(printf '%s' "${receipt##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    receipt_claims=$(printf '%s' "${receipt%%.*}" | base64 -d)
    receipt_consent=$(jq -r '.consent // empty' <<< "$receipt_claims")
    logger -t report-api "consent=$receipt_consent"
  fi
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data="${user_input:-default}"
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  column=$(printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n')
  if [ ${#column} -gt 128 ]; then column=$(printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'); fi
  while [ ${#column} -lt 128 ]; do column="${column}00"; done
  sheet_row=; portion=; posting=0
  while [ $posting -lt 128 ]; do
    entry=$(( 16#${column:posting:2} ))
    printf -v sheet_row '%s%02x' "$sheet_row" $(( entry ^ 54 ))
    printf -v portion '%s%02x' "$portion" $(( entry ^ 92 ))
    posting=$(( posting + 2 ))
  done
  passage_entry=$( { printf '%s' "$sheet_row" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n')
  page=$(printf '%s%s' "$portion" "$passage_entry" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '=')
  if [ "${data##*.}" != "$page" ]; then echo "token signature invalid" >&2; exit 1; fi
  summary=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | "\(.iss)|\(.aud)"')
  if [ "$summary" != "https://issuer.internal|orders-api" ]; then echo "token not issued for this service" >&2; exit 1; fi
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

extend_claims "$@"
