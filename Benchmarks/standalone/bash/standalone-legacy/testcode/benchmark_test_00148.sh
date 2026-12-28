#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_orders() {
  user_input="$HTTP_COOKIE"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  outline=`printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n'`
  if [ ${#outline} -gt 128 ]; then outline=`printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`; fi
  while [ ${#outline} -lt 128 ]; do outline="${outline}00"; done
  caption_panel=; slot_line=; portion_part=0
  while [ $portion_part -lt 128 ]; do
    item_field=$(( 16#${outline:portion_part:2} ))
    printf -v caption_panel '%s%02x' "$caption_panel" $(( item_field ^ 54 ))
    printf -v slot_line '%s%02x' "$slot_line" $(( item_field ^ 92 ))
    portion_part=$(( portion_part + 2 ))
  done
  tile_card=` { printf '%s' "$caption_panel" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`
  outline_part=`printf '%s%s' "$slot_line" "$tile_card" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '='`
  if [ "${data##*.}" != "$outline_part" ]; then echo "token signature invalid" >&2; exit 1; fi
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

extend_orders "$@"
