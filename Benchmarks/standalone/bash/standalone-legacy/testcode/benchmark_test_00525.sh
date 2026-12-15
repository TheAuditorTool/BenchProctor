#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_inspections() {
  user_input="$HTTP_USER_AGENT"
  data=`printf "%s" "${user_input}" | tr -s " "`
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

list_inspections "$@"
