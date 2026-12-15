#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_coupons() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

estimate_coupons "$@"
