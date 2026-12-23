#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_products() {
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=$(printf '%s' "${statement%%.*}" | base64 -d)
    if [ "$(jq -r '"\(.iss)|\(.aud)"' <<< "$statement_claims")" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
    statement_device=$(jq -r '.device // empty' <<< "$statement_claims")
    printf 'X-Device: %s\r\n' "$statement_device"
  fi
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=$(echo "$user_input" | xxd -r -p 2>/dev/null || echo "")
  page=$(printf '%s' "${data%%.*}" | base64 -d | jq -r '.kid // empty')
  page=$(basename -- "$page")
  if [ -z "$page" ] || [ ! -f "/etc/app/keys/$page.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$page.pub" -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

reopen_products "$@"
