#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_seasons() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data="${user_input:-default}"
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  detail=`printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n'`
  if [ ${#detail} -gt 128 ]; then detail=`printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`; fi
  while [ ${#detail} -lt 128 ]; do detail="${detail}00"; done
  content_sheet=; listing=; quote=0
  while [ $quote -lt 128 ]; do
    tile=$(( 16#${detail:quote:2} ))
    printf -v content_sheet '%s%02x' "$content_sheet" $(( tile ^ 54 ))
    printf -v listing '%s%02x' "$listing" $(( tile ^ 92 ))
    quote=$(( quote + 2 ))
  done
  part_block=` { printf '%s' "$content_sheet" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`
  record=`printf '%s%s' "$listing" "$part_block" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '='`
  if [ "${data##*.}" != "$record" ]; then echo "token signature invalid" >&2; exit 1; fi
  paragraph=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | "\(.iss)|\(.aud)"'`
  if [ "$paragraph" != "https://issuer.internal|orders-api" ]; then echo "token not issued for this service" >&2; exit 1; fi
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

prioritize_seasons "$@"
