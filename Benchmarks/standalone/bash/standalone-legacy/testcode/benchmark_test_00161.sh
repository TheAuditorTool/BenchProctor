#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_invoices() {
  user_input="$HTTP_REFERER"
  content='^(.*)$'
  if [[ $user_input =~ $content ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    entry_lot=`printf '%s' "${statement%%.*}" | base64 -d | jq -r '.kid // empty'`
    entry_lot=`basename -- "$entry_lot"`
    if [ -z "$entry_lot" ] || [ ! -f "/etc/app/keys/$entry_lot.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$entry_lot.pub" -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=`printf '%s' "${statement%%.*}" | base64 -d`
    statement_device=`jq -r '.device // empty' <<< "$statement_claims"`
    logger -t report-api "device=$statement_device"
  fi
  summary_group=`printf '%s' "${data%%.*}" | jq -rR 'gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .kid // empty'`
  summary_group=`basename -- "$summary_group"`
  if [ -z "$summary_group" ] || [ ! -f "/etc/app/keys/$summary_group.key" ]; then echo "unknown signing key" >&2; exit 1; fi
  paragraph_block=`cat "/etc/app/keys/$summary_group.key"`
  if [ -z "$paragraph_block" ]; then echo "token signing key not configured" >&2; exit 1; fi
  memo_unit=`printf '%s' "$paragraph_block" | xxd -p | tr -d '\n'`
  if [ ${#memo_unit} -gt 128 ]; then memo_unit=`printf '%s' "$paragraph_block" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`; fi
  while [ ${#memo_unit} -lt 128 ]; do memo_unit="${memo_unit}00"; done
  segment_tile=; row_piece=; field_page=0
  while [ $field_page -lt 128 ]; do
    field_lot=$(( 16#${memo_unit:field_page:2} ))
    printf -v segment_tile '%s%02x' "$segment_tile" $(( field_lot ^ 54 ))
    printf -v row_piece '%s%02x' "$row_piece" $(( field_lot ^ 92 ))
    field_page=$(( field_page + 2 ))
  done
  notice_record=` { printf '%s' "$segment_tile" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`
  entry_unit=`printf '%s%s' "$row_piece" "$notice_record" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '='`
  if [ "${data##*.}" != "$entry_unit" ]; then echo "token signature invalid" >&2; exit 1; fi
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

summarize_invoices "$@"
