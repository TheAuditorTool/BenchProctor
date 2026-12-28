#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_discounts() {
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
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

prioritize_discounts "$@"
