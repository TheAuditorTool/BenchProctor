#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_leases() {
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=$(printf '%s' "${statement%%.*}" | base64 -d)
    statement_device=$(jq -r '.device // empty' <<< "$statement_claims")
    printf 'X-Device: %s\r\n' "$statement_device"
  fi
  user_input="${HTTP_X_TAG%%, *}"
  if page=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$page"
  else
    data="${user_input}"
  fi
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

publish_leases "$@"
