#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_tours() {
  user_input="$QUERY_STRING"
  data=""
  for entry in "$user_input" ""; do if [ -n "$entry" ]; then data="$entry"; break; fi; done
  receipt="${HTTP_X_CONSENT_RECEIPT:-}"
  if [ -n "$receipt" ]; then
    receipt_kid=$(printf '%s' "${receipt%%.*}" | base64 -d | jq -r '.kid // empty')
    receipt_kid=$(basename -- "$receipt_kid")
    if [ -z "$receipt_kid" ] || [ ! -f "/etc/app/keys/$receipt_kid.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${receipt%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$receipt_kid.pub" -signature <(printf '%s' "${receipt##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    receipt_claims=$(printf '%s' "${receipt%%.*}" | base64 -d)
    receipt_consent=$(jq -r '.consent // empty' <<< "$receipt_claims")
    printf 'X-Consent: %s\r\n' "$receipt_consent"
  fi
  clause_unit=$(printf '%s' "${data%%.*}" | jq -rR 'gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .kid // empty')
  clause_unit=$(basename -- "$clause_unit")
  if [ -z "$clause_unit" ] || [ ! -f "/etc/app/keys/$clause_unit.key" ]; then echo "unknown signing key" >&2; exit 1; fi
  part=$(cat "/etc/app/keys/$clause_unit.key")
  if [ -z "$part" ]; then echo "token signing key not configured" >&2; exit 1; fi
  page=$(printf '%s' "$part" | xxd -p | tr -d '\n')
  if [ ${#page} -gt 128 ]; then page=$(printf '%s' "$part" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'); fi
  while [ ${#page} -lt 128 ]; do page="${page}00"; done
  posting=; slot_leaf=; portion=0
  while [ $portion -lt 128 ]; do
    column=$(( 16#${page:portion:2} ))
    printf -v posting '%s%02x' "$posting" $(( column ^ 54 ))
    printf -v slot_leaf '%s%02x' "$slot_leaf" $(( column ^ 92 ))
    portion=$(( portion + 2 ))
  done
  summary=$( { printf '%s' "$posting" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n')
  sample_unit=$(printf '%s%s' "$slot_leaf" "$summary" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '=')
  if [ "${data##*.}" != "$sample_unit" ]; then echo "token signature invalid" >&2; exit 1; fi
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

duplicate_tours "$@"
