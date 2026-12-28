#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_programs() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  unfold_leaf() { local sample="$1"; printf "%s" "${sample%"${sample##*[![:space:]]}"}"; }
  data=$(unfold_leaf "$user_input")
  receipt="${HTTP_X_CONSENT_RECEIPT:-}"
  if [ -n "$receipt" ]; then
    if ! printf '%s' "${receipt%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${receipt##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    receipt_claims=$(printf '%s' "${receipt%%.*}" | base64 -d)
    if [ "$(jq -r '"\(.iss)|\(.aud)"' <<< "$receipt_claims")" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
    receipt_consent=$(jq -r '.consent // empty' <<< "$receipt_claims")
    printf 'X-Consent: %s\r\n' "$receipt_consent"
  fi
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

estimate_programs "$@"
