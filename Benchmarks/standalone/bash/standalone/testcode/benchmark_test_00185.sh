#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_balances() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input:0:1048576}"
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  if [ "$(jq -r '"\(.iss)|\(.aud)"' <<< "$_claims")" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

transfer_balances "$@"
