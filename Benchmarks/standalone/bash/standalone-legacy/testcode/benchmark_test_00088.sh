#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_projects() {
  user_input="$HTTP_HOST"
  data="${user_input:0:1048576}"
  receipt="${HTTP_X_CONSENT_RECEIPT:-}"
  if [ -n "$receipt" ]; then
    if ! printf '%s' "${receipt%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${receipt##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    receipt_claims=`printf '%s' "${receipt%%.*}" | base64 -d`
    if [ "`jq -r '"\(.iss)|\(.aud)"' <<< "$receipt_claims"`" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
    receipt_consent=`jq -r '.consent // empty' <<< "$receipt_claims"`
    logger -t report-api "consent=$receipt_consent"
  fi
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  detail=`printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n'`
  if [ ${#detail} -gt 128 ]; then detail=`printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`; fi
  while [ ${#detail} -lt 128 ]; do detail="${detail}00"; done
  notice_extent=; quote=; paragraph=0
  while [ $paragraph -lt 128 ]; do
    tile=$(( 16#${detail:paragraph:2} ))
    printf -v notice_extent '%s%02x' "$notice_extent" $(( tile ^ 54 ))
    printf -v quote '%s%02x' "$quote" $(( tile ^ 92 ))
    paragraph=$(( paragraph + 2 ))
  done
  card_column=` { printf '%s' "$notice_extent" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`
  record=`printf '%s%s' "$quote" "$card_column" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '='`
  if [ "${data##*.}" != "$record" ]; then echo "token signature invalid" >&2; exit 1; fi
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

show_projects "$@"
