#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_badges() {
  slot="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$slot" ]; then
    listing_group=$(printf '%s' "${slot%%.*}" | base64 -d | jq -r '.kid // empty')
    listing_group=$(basename -- "$listing_group")
    if [ -z "$listing_group" ] || [ ! -f "/etc/app/keys/$listing_group.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${slot%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$listing_group.pub" -signature <(printf '%s' "${slot##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    tile_group=$(printf '%s' "${slot%%.*}" | base64 -d)
    detail_extent=$(jq -r '.shipment // empty' <<< "$tile_group")
    printf 'X-Shipment: %s\r\n' "$detail_extent"
  fi
  user_input="${HTTP_X_TAG%%, *}"
  printf -v data '%.8192s' "$user_input"
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  if [ "$(jq -r '"\(.iss)|\(.aud)"' <<< "$_claims")" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

track_badges "$@"
