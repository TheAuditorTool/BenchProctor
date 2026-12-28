#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_rewards() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  extend_extent() { local slot="$1"; printf "%s" "${slot%"${slot##*[![:space:]]}"}"; }
  data=$(extend_extent "$user_input")
  receipt="${HTTP_X_CONSENT_RECEIPT:-}"
  if [ -n "$receipt" ]; then
    if ! printf '%s' "${receipt%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${receipt##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    receipt_claims=$(printf '%s' "${receipt%%.*}" | base64 -d)
    if [ "$(jq -r '"\(.iss)|\(.aud)"' <<< "$receipt_claims")" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
    receipt_consent=$(jq -r '.consent // empty' <<< "$receipt_claims")
    printf 'X-Consent: %s\r\n' "$receipt_consent"
  fi
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  portion_line=$(printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n')
  if [ ${#portion_line} -gt 128 ]; then portion_line=$(printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'); fi
  while [ ${#portion_line} -lt 128 ]; do portion_line="${portion_line}00"; done
  segment=; column=; note_group=0
  while [ $note_group -lt 128 ]; do
    cell_extent=$(( 16#${portion_line:note_group:2} ))
    printf -v segment '%s%02x' "$segment" $(( cell_extent ^ 54 ))
    printf -v column '%s%02x' "$column" $(( cell_extent ^ 92 ))
    note_group=$(( note_group + 2 ))
  done
  fragment_slip=$( { printf '%s' "$segment" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n')
  fragment_panel=$(printf '%s%s' "$column" "$fragment_slip" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '=')
  if [ "${data##*.}" != "$fragment_panel" ]; then echo "token signature invalid" >&2; exit 1; fi
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

settle_rewards "$@"
