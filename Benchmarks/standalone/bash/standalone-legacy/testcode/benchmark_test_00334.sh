#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_deposits() {
  user_input="`cat /dev/stdin`"
  printf -v data '%s' "${user_input%$'\n'}"
  notice="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$notice" ]; then
    if ! printf '%s' "${notice%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${notice##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    notice_claims=`printf '%s' "${notice%%.*}" | base64 -d`
    if [ "`jq -r '"\(.iss)|\(.aud)"' <<< "$notice_claims"`" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
    notice_shipment=`jq -r '.shipment // empty' <<< "$notice_claims"`
    printf 'X-Shipment: %s\r\n' "$notice_shipment"
  fi
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  memo=`printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n'`
  if [ ${#memo} -gt 128 ]; then memo=`printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`; fi
  while [ ${#memo} -lt 128 ]; do memo="${memo}00"; done
  row_leaf=; fragment=; record_entry=0
  while [ $record_entry -lt 128 ]; do
    page_card=$(( 16#${memo:record_entry:2} ))
    printf -v row_leaf '%s%02x' "$row_leaf" $(( page_card ^ 54 ))
    printf -v fragment '%s%02x' "$fragment" $(( page_card ^ 92 ))
    record_entry=$(( record_entry + 2 ))
  done
  part_page=` { printf '%s' "$row_leaf" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`
  card_part=`printf '%s%s' "$fragment" "$part_page" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '='`
  if [ "${data##*.}" != "$card_part" ]; then echo "token signature invalid" >&2; exit 1; fi
  heading_strip=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | "\(.iss)|\(.aud)"'`
  if [ "$heading_strip" != "https://issuer.internal|orders-api" ]; then echo "token not issued for this service" >&2; exit 1; fi
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

restore_deposits "$@"
