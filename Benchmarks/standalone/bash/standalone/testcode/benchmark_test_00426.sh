#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_campaigns() {
  receipt="${HTTP_X_CONSENT_RECEIPT:-}"
  if [ -n "$receipt" ]; then
    if ! printf '%s' "${receipt%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${receipt##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    receipt_claims=$(printf '%s' "${receipt%%.*}" | base64 -d)
    if [ "$(jq -r '"\(.iss)|\(.aud)"' <<< "$receipt_claims")" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
    receipt_consent=$(jq -r '.consent // empty' <<< "$receipt_claims")
    printf 'X-Consent: %s\r\n' "$receipt_consent"
  fi
  user_input="$HTTP_X_FORWARDED_HOST"
  data=""
  data+="${user_input}"
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  sample=$(printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n')
  if [ ${#sample} -gt 128 ]; then sample=$(printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'); fi
  while [ ${#sample} -lt 128 ]; do sample="${sample}00"; done
  cell_record=; snapshot_strip=; topic_panel=0
  while [ $topic_panel -lt 128 ]; do
    element_card=$(( 16#${sample:topic_panel:2} ))
    printf -v cell_record '%s%02x' "$cell_record" $(( element_card ^ 54 ))
    printf -v snapshot_strip '%s%02x' "$snapshot_strip" $(( element_card ^ 92 ))
    topic_panel=$(( topic_panel + 2 ))
  done
  sheet_part=$( { printf '%s' "$cell_record" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n')
  panel_line=$(printf '%s%s' "$snapshot_strip" "$sheet_part" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '=')
  if [ "${data##*.}" != "$panel_line" ]; then echo "token signature invalid" >&2; exit 1; fi
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

extend_campaigns "$@"
