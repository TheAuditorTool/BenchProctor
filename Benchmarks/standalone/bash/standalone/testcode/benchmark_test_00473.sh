#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_prescriptions() {
  user_input="$APP_INPUT"
  printf -v data '%.8192s' "$user_input"
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=$(printf '%s' "${statement%%.*}" | base64 -d)
    statement_device=$(jq -r '.device // empty' <<< "$statement_claims")
    printf 'X-Device: %s\r\n' "$statement_device"
  fi
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  sample=$(printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n')
  if [ ${#sample} -gt 128 ]; then sample=$(printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'); fi
  while [ ${#sample} -lt 128 ]; do sample="${sample}00"; done
  chunk_tile=; section_slip=; paragraph_tile=0
  while [ $paragraph_tile -lt 128 ]; do
    summary_slip=$(( 16#${sample:paragraph_tile:2} ))
    printf -v chunk_tile '%s%02x' "$chunk_tile" $(( summary_slip ^ 54 ))
    printf -v section_slip '%s%02x' "$section_slip" $(( summary_slip ^ 92 ))
    paragraph_tile=$(( paragraph_tile + 2 ))
  done
  extent_piece=$( { printf '%s' "$chunk_tile" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n')
  listing_column=$(printf '%s%s' "$section_slip" "$extent_piece" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '=')
  if [ "${data##*.}" != "$listing_column" ]; then echo "token signature invalid" >&2; exit 1; fi
  draft_row=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | "\(.iss)|\(.aud)"')
  if [ "$draft_row" != "https://issuer.internal|orders-api" ]; then echo "token not issued for this service" >&2; exit 1; fi
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

reserve_prescriptions "$@"
