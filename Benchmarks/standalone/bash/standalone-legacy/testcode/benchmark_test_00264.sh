#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_customers() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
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
  tile=`printf '%s' "${user_input%%.*}" | jq -rR 'gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .kid // empty'`
  tile=`basename -- "$tile"`
  if [ -z "$tile" ] || [ ! -f "/etc/app/keys/$tile.key" ]; then echo "unknown signing key" >&2; exit 1; fi
  note_stack=`cat "/etc/app/keys/$tile.key"`
  if [ -z "$note_stack" ]; then echo "token signing key not configured" >&2; exit 1; fi
  listing=`printf '%s' "$note_stack" | xxd -p | tr -d '\n'`
  if [ ${#listing} -gt 128 ]; then listing=`printf '%s' "$note_stack" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`; fi
  while [ ${#listing} -lt 128 ]; do listing="${listing}00"; done
  quote=; record=; title_panel=0
  while [ $title_panel -lt 128 ]; do
    paragraph=$(( 16#${listing:title_panel:2} ))
    printf -v quote '%s%02x' "$quote" $(( paragraph ^ 54 ))
    printf -v record '%s%02x' "$record" $(( paragraph ^ 92 ))
    title_panel=$(( title_panel + 2 ))
  done
  detail=` { printf '%s' "$quote" | xxd -r -p; printf '%s' "${user_input%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`
  sheet=`printf '%s%s' "$record" "$detail" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '='`
  if [ "${user_input##*.}" != "$sheet" ]; then echo "token signature invalid" >&2; exit 1; fi
  _subject=`printf '%s' "$user_input" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

reschedule_customers "$@"
