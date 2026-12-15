#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_grants() {
  user_input="$HTTP_COOKIE"
  data="${user_input:-default}"
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

prioritize_grants "$@"
