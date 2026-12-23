#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_courses() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data="${user_input//$'\t'/ }"
  notice="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$notice" ]; then
    if ! printf '%s' "${notice%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${notice##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    notice_claims=$(printf '%s' "${notice%%.*}" | base64 -d)
    notice_shipment=$(jq -r '.shipment // empty' <<< "$notice_claims")
    logger -t report-api "shipment=$notice_shipment"
  fi
  column=$(printf '%s' "${data%%.*}" | jq -rR 'gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .kid // empty')
  column=$(basename -- "$column")
  if [ -z "$column" ] || [ ! -f "/etc/app/keys/$column.key" ]; then echo "unknown signing key" >&2; exit 1; fi
  passage_extent=$(cat "/etc/app/keys/$column.key")
  if [ -z "$passage_extent" ]; then echo "token signing key not configured" >&2; exit 1; fi
  summary=$(printf '%s' "$passage_extent" | xxd -p | tr -d '\n')
  if [ ${#summary} -gt 128 ]; then summary=$(printf '%s' "$passage_extent" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'); fi
  while [ ${#summary} -lt 128 ]; do summary="${summary}00"; done
  portion=; page=; subject_piece=0
  while [ $subject_piece -lt 128 ]; do
    part=$(( 16#${summary:subject_piece:2} ))
    printf -v portion '%s%02x' "$portion" $(( part ^ 54 ))
    printf -v page '%s%02x' "$page" $(( part ^ 92 ))
    subject_piece=$(( subject_piece + 2 ))
  done
  entry=$( { printf '%s' "$portion" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n')
  posting=$(printf '%s%s' "$page" "$entry" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '=')
  if [ "${data##*.}" != "$posting" ]; then echo "token signature invalid" >&2; exit 1; fi
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

close_courses "$@"
