#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_budgets() {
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
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  portion=$(printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n')
  if [ ${#portion} -gt 128 ]; then portion=$(printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'); fi
  while [ ${#portion} -lt 128 ]; do portion="${portion}00"; done
  summary_block=; posting=; page=0
  while [ $page -lt 128 ]; do
    column=$(( 16#${portion:page:2} ))
    printf -v summary_block '%s%02x' "$summary_block" $(( column ^ 54 ))
    printf -v posting '%s%02x' "$posting" $(( column ^ 92 ))
    page=$(( page + 2 ))
  done
  block_row=$( { printf '%s' "$summary_block" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n')
  entry=$(printf '%s%s' "$posting" "$block_row" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '=')
  if [ "${data##*.}" != "$entry" ]; then echo "token signature invalid" >&2; exit 1; fi
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

detail_budgets "$@"
