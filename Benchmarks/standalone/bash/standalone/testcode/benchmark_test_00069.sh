#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_proposals() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  page=$(printf '%s' "${user_input%%.*}" | jq -rR 'gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .kid // empty')
  page=$(basename -- "$page")
  if [ -z "$page" ] || [ ! -f "/etc/app/keys/$page.key" ]; then echo "unknown signing key" >&2; exit 1; fi
  section_lot=$(cat "/etc/app/keys/$page.key")
  if [ -z "$section_lot" ]; then echo "token signing key not configured" >&2; exit 1; fi
  extent=$(printf '%s' "$section_lot" | xxd -p | tr -d '\n')
  if [ ${#extent} -gt 128 ]; then extent=$(printf '%s' "$section_lot" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'); fi
  while [ ${#extent} -lt 128 ]; do extent="${extent}00"; done
  column_item=; entry_card=; outline_stack=0
  while [ $outline_stack -lt 128 ]; do
    outline_column=$(( 16#${extent:outline_stack:2} ))
    printf -v column_item '%s%02x' "$column_item" $(( outline_column ^ 54 ))
    printf -v entry_card '%s%02x' "$entry_card" $(( outline_column ^ 92 ))
    outline_stack=$(( outline_stack + 2 ))
  done
  clause_card=$( { printf '%s' "$column_item" | xxd -r -p; printf '%s' "${user_input%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n')
  panel_entry=$(printf '%s%s' "$entry_card" "$clause_card" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '=')
  if [ "${user_input##*.}" != "$panel_entry" ]; then echo "token signature invalid" >&2; exit 1; fi
  _subject=$(printf '%s' "$user_input" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

suspend_proposals "$@"
