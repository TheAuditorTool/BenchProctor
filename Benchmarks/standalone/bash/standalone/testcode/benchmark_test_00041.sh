#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_carriers() {
  user_input="$(cat /dev/stdin)"
  _claims=$(printf '%s' "${user_input%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

plan_carriers "$@"
