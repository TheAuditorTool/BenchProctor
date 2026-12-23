#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_periods() {
  user_input="$HTTP_USER_AGENT"
  printf -v data '%.8192s' "$user_input"
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

track_periods "$@"
