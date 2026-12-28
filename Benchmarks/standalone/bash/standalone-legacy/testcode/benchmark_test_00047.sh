#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_collections() {
  user_input="${HTTP_X_TAG%%, *}"
  printf -v data '%.8192s' "$user_input"
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

hold_collections "$@"
