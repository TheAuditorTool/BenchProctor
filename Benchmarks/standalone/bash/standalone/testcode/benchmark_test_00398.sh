#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_rentals() {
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
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

suspend_rentals "$@"
