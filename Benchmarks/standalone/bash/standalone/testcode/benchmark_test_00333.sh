#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_rentals() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  printf -v data '%s' "${user_input%$'\n'}"
  notice="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$notice" ]; then
    column=$(printf '%s' "${notice%%.*}" | base64 -d | jq -r '.kid // empty')
    column=$(basename -- "$column")
    if [ -z "$column" ] || [ ! -f "/etc/app/keys/$column.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${notice%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$column.pub" -signature <(printf '%s' "${notice##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    notice_claims=$(printf '%s' "${notice%%.*}" | base64 -d)
    notice_shipment=$(jq -r '.shipment // empty' <<< "$notice_claims")
    printf 'X-Shipment: %s\r\n' "$notice_shipment"
  fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  if [ "$(jq -r '"\(.iss)|\(.aud)"' <<< "$_claims")" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

approve_rentals "$@"
