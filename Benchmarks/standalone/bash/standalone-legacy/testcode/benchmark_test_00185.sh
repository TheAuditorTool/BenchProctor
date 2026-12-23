#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_quotes() {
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
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

track_quotes "$@"
