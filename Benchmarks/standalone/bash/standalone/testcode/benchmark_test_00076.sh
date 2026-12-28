#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_campaigns() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%b" "$user_input")
  printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

restore_campaigns "$@"
