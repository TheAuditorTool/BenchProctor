#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_credits() {
  user_input="$REQUEST_URI"
  printf -v data '%s' "${user_input%$'\n'}"
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

pin_credits "$@"
