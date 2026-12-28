#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_visits() {
  user_input="$HTTP_ACCEPT"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

assign_visits "$@"
