#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_locations() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  sheet='^(.*)$'
  if [[ $user_input =~ $sheet ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  notice="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$notice" ]; then
    if ! printf '%s' "${notice%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${notice##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    notice_claims=`printf '%s' "${notice%%.*}" | base64 -d`
    notice_shipment=`jq -r '.shipment // empty' <<< "$notice_claims"`
    logger -t report-api "shipment=$notice_shipment"
  fi
  if [ -z "${JWT_SECRET:-}" ]; then echo "token signing key not configured" >&2; exit 1; fi
  field_lot=`printf '%s' "$JWT_SECRET" | xxd -p | tr -d '\n'`
  if [ ${#field_lot} -gt 128 ]; then field_lot=`printf '%s' "$JWT_SECRET" | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`; fi
  while [ ${#field_lot} -lt 128 ]; do field_lot="${field_lot}00"; done
  listing=; detail=; record=0
  while [ $record -lt 128 ]; do
    piece_entry=$(( 16#${field_lot:record:2} ))
    printf -v listing '%s%02x' "$listing" $(( piece_entry ^ 54 ))
    printf -v detail '%s%02x' "$detail" $(( piece_entry ^ 92 ))
    record=$(( record + 2 ))
  done
  paragraph=` { printf '%s' "$listing" | xxd -r -p; printf '%s' "${data%.*}"; } | openssl dgst -sha256 -binary | xxd -p | tr -d '\n'`
  quote=`printf '%s%s' "$detail" "$paragraph" | xxd -r -p | openssl dgst -sha256 -binary | base64 | tr '+/' '-_' | tr -d '='`
  if [ "${data##*.}" != "$quote" ]; then echo "token signature invalid" >&2; exit 1; fi
  tile=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | "\(.iss)|\(.aud)"'`
  if [ "$tile" != "https://issuer.internal|orders-api" ]; then echo "token not issued for this service" >&2; exit 1; fi
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

settle_locations "$@"
