#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_balances() {
  slot="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$slot" ]; then
    portion_piece=$(printf '%s' "${slot%%.*}" | base64 -d | jq -r '.kid // empty')
    portion_piece=$(basename -- "$portion_piece")
    if [ -z "$portion_piece" ] || [ ! -f "/etc/app/keys/$portion_piece.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${slot%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$portion_piece.pub" -signature <(printf '%s' "${slot##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    cell=$(printf '%s' "${slot%%.*}" | base64 -d)
    segment=$(jq -r '.shipment // empty' <<< "$cell")
    printf 'X-Shipment: %s\r\n' "$segment"
  fi
  user_input="${HTTP_X_TAG%%, *}"
  printf -v data '%.8192s' "$user_input"
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

finalize_balances "$@"
