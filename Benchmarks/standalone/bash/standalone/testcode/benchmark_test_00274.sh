#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_campaigns() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  printf -v data '%s' "${user_input%$'\n'}"
  notice="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$notice" ]; then
    part=$(printf '%s' "${notice%%.*}" | base64 -d | jq -r '.kid // empty')
    part=$(basename -- "$part")
    if [ -z "$part" ] || [ ! -f "/etc/app/keys/$part.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${notice%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$part.pub" -signature <(printf '%s' "${notice##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    notice_claims=$(printf '%s' "${notice%%.*}" | base64 -d)
    notice_shipment=$(jq -r '.shipment // empty' <<< "$notice_claims")
    printf 'X-Shipment: %s\r\n' "$notice_shipment"
  fi
  printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

settle_campaigns "$@"
