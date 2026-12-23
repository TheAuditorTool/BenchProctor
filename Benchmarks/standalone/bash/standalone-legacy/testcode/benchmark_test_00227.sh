#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_loans() {
  notice="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$notice" ]; then
    notice_kid=`printf '%s' "${notice%%.*}" | base64 -d | jq -r '.kid // empty'`
    notice_kid=`basename -- "$notice_kid"`
    if [ -z "$notice_kid" ] || [ ! -f "/etc/app/keys/$notice_kid.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${notice%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$notice_kid.pub" -signature <(printf '%s' "${notice##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    notice_claims=`printf '%s' "${notice%%.*}" | base64 -d`
    notice_shipment=`jq -r '.shipment // empty' <<< "$notice_claims"`
    printf 'X-Shipment: %s\r\n' "$notice_shipment"
  fi
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  quote=`printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n'`
  if [ ${#quote} -gt 128 ]; then quote=`printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`; fi
  while [ ${#quote} -lt 128 ]; do quote="${quote}00"; done
  fragment_block=; detail=; tile=0
  while [ $tile -lt 128 ]; do
    paragraph=$(( 16#${quote:tile:2} ))
    printf -v fragment_block '%s%02x' "$fragment_block" $(( paragraph ^ 54 ))
    printf -v detail '%s%02x' "$detail" $(( paragraph ^ 92 ))
    tile=$(( tile + 2 ))
  done
  content_item=` { printf '%s' "$fragment_block" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`
  listing=`printf '%s%s' "$detail" "$content_item" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '='`
  if [ "${data##*.}" != "$listing" ]; then echo "token signature invalid" >&2; exit 1; fi
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

show_loans "$@"
