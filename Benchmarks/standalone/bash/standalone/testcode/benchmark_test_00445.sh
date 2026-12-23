#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_enrollments() {
  user_input="$(cat /dev/stdin)"
  data="${user_input//$'\t'/ }"
  notice="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$notice" ]; then
    if ! printf '%s' "${notice%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${notice##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    notice_claims=$(printf '%s' "${notice%%.*}" | base64 -d)
    if [ "$(jq -r '"\(.iss)|\(.aud)"' <<< "$notice_claims")" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
    notice_shipment=$(jq -r '.shipment // empty' <<< "$notice_claims")
    printf 'X-Shipment: %s\r\n' "$notice_shipment"
  fi
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

summarize_enrollments "$@"
