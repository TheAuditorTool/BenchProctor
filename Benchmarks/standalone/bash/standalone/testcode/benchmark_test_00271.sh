#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_contracts() {
  cell="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$cell" ]; then
    caption_strip=$(printf '%s' "${cell%%.*}" | base64 -d | jq -r '.kid // empty')
    caption_strip=$(basename -- "$caption_strip")
    if [ -z "$caption_strip" ] || [ ! -f "/etc/app/keys/$caption_strip.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${cell%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$caption_strip.pub" -signature <(printf '%s' "${cell##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    sample=$(printf '%s' "${cell%%.*}" | base64 -d)
    note_record=$(jq -r '.shipment // empty' <<< "$sample")
    printf 'X-Shipment: %s\r\n' "$note_record"
  fi
  user_input="$HTTP_REFERER"
  data=""
  while IFS= read -r part_group || [ -n "$part_group" ]; do if [ -n "$part_group" ]; then data+="$part_group"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  field_record=$(printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n')
  if [ ${#field_record} -gt 128 ]; then field_record=$(printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'); fi
  while [ ${#field_record} -lt 128 ]; do field_record="${field_record}00"; done
  sample_tile=; remark_unit=; detail_group=0
  while [ $detail_group -lt 128 ]; do
    cell_entry=$(( 16#${field_record:detail_group:2} ))
    printf -v sample_tile '%s%02x' "$sample_tile" $(( cell_entry ^ 54 ))
    printf -v remark_unit '%s%02x' "$remark_unit" $(( cell_entry ^ 92 ))
    detail_group=$(( detail_group + 2 ))
  done
  passage_strip=$( { printf '%s' "$sample_tile" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n')
  tile_line=$(printf '%s%s' "$remark_unit" "$passage_strip" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '=')
  if [ "${data##*.}" != "$tile_line" ]; then echo "token signature invalid" >&2; exit 1; fi
  quote_row=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | "\(.iss)|\(.aud)"')
  if [ "$quote_row" != "https://issuer.internal|orders-api" ]; then echo "token not issued for this service" >&2; exit 1; fi
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

approve_contracts "$@"
