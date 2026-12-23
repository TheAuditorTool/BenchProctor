#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_enrollments() {
  user_input="$HTTP_USER_AGENT"
  data=`printf "%s" "${user_input}" | tr -s " "`
  tile=`printf '%s' "${data%%.*}" | jq -rR 'gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .kid // empty'`
  tile=`basename -- "$tile"`
  if [ -z "$tile" ] || [ ! -f "/etc/app/keys/$tile.key" ]; then echo "unknown signing key" >&2; exit 1; fi
  draft_column=`cat "/etc/app/keys/$tile.key"`
  if [ -z "$draft_column" ]; then echo "token signing key not configured" >&2; exit 1; fi
  detail=`printf '%s' "$draft_column" | xxd -p | tr -d '\n'`
  if [ ${#detail} -gt 128 ]; then detail=`printf '%s' "$draft_column" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`; fi
  while [ ${#detail} -lt 128 ]; do detail="${detail}00"; done
  listing=; record=; record_block=0
  while [ $record_block -lt 128 ]; do
    quote=$(( 16#${detail:record_block:2} ))
    printf -v listing '%s%02x' "$listing" $(( quote ^ 54 ))
    printf -v record '%s%02x' "$record" $(( quote ^ 92 ))
    record_block=$(( record_block + 2 ))
  done
  paragraph=` { printf '%s' "$listing" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`
  sheet=`printf '%s%s' "$record" "$paragraph" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '='`
  if [ "${data##*.}" != "$sheet" ]; then echo "token signature invalid" >&2; exit 1; fi
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

rate_enrollments "$@"
