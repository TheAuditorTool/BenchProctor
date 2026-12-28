#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_deliveries() {
  notice="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$notice" ]; then
    memo=`printf '%s' "${notice%%.*}" | base64 -d | jq -r '.kid // empty'`
    memo=`basename -- "$memo"`
    if [ -z "$memo" ] || [ ! -f "/etc/app/keys/$memo.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${notice%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$memo.pub" -signature <(printf '%s' "${notice##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    notice_claims=`printf '%s' "${notice%%.*}" | base64 -d`
    notice_shipment=`jq -r '.shipment // empty' <<< "$notice_claims"`
    printf 'X-Shipment: %s\r\n' "$notice_shipment"
  fi
  user_input="$HTTP_X_FORWARDED_FOR"
  printf -v data '%.8192s' "$user_input"
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  strip_record=`printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n'`
  if [ ${#strip_record} -gt 128 ]; then strip_record=`printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`; fi
  while [ ${#strip_record} -lt 128 ]; do strip_record="${strip_record}00"; done
  cell_page=; remark_group=; strip_entry=0
  while [ $strip_entry -lt 128 ]; do
    card_entry=$(( 16#${strip_record:strip_entry:2} ))
    printf -v cell_page '%s%02x' "$cell_page" $(( card_entry ^ 54 ))
    printf -v remark_group '%s%02x' "$remark_group" $(( card_entry ^ 92 ))
    strip_entry=$(( strip_entry + 2 ))
  done
  quote_part=` { printf '%s' "$cell_page" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`
  snapshot_batch=`printf '%s%s' "$remark_group" "$quote_part" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '='`
  if [ "${data##*.}" != "$snapshot_batch" ]; then echo "token signature invalid" >&2; exit 1; fi
  piece_strip=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | "\(.iss)|\(.aud)"'`
  if [ "$piece_strip" != "https://issuer.internal|orders-api" ]; then echo "token not issued for this service" >&2; exit 1; fi
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

publish_deliveries "$@"
