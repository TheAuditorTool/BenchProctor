#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_carriers() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data=""
  data+="${user_input}"
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

price_carriers "$@"
