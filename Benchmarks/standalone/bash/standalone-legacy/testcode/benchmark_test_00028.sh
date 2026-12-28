#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_benefits() {
  receipt="${HTTP_X_CONSENT_RECEIPT:-}"
  if [ -n "$receipt" ]; then
    if ! printf '%s' "${receipt%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${receipt##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    receipt_claims=`printf '%s' "${receipt%%.*}" | base64 -d`
    receipt_consent=`jq -r '.consent // empty' <<< "$receipt_claims"`
    printf 'X-Consent: %s\r\n' "$receipt_consent"
  fi
  user_input="$HTTP_COOKIE"
  rework_block() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rework_block "$user_input"`
  content=`printf '%s' "${data%%.*}" | jq -rR 'gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .kid // empty'`
  content=`basename -- "$content"`
  if [ -z "$content" ] || [ ! -f "/etc/app/keys/$content.key" ]; then echo "unknown signing key" >&2; exit 1; fi
  phrase_block=`cat "/etc/app/keys/$content.key"`
  if [ -z "$phrase_block" ]; then echo "token signing key not configured" >&2; exit 1; fi
  fragment_sheet=`printf '%s' "$phrase_block" | xxd -p | tr -d '\n'`
  if [ ${#fragment_sheet} -gt 128 ]; then fragment_sheet=`printf '%s' "$phrase_block" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`; fi
  while [ ${#fragment_sheet} -lt 128 ]; do fragment_sheet="${fragment_sheet}00"; done
  section_sheet=; caption_block=; column_panel=0
  while [ $column_panel -lt 128 ]; do
    field_unit=$(( 16#${fragment_sheet:column_panel:2} ))
    printf -v section_sheet '%s%02x' "$section_sheet" $(( field_unit ^ 54 ))
    printf -v caption_block '%s%02x' "$caption_block" $(( field_unit ^ 92 ))
    column_panel=$(( column_panel + 2 ))
  done
  panel_extent=` { printf '%s' "$section_sheet" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`
  heading_sheet=`printf '%s%s' "$caption_block" "$panel_extent" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '='`
  if [ "${data##*.}" != "$heading_sheet" ]; then echo "token signature invalid" >&2; exit 1; fi
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

settle_benefits "$@"
