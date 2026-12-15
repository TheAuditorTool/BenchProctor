#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_departments() {
  user_input="`cat /dev/stdin`"
  printf '%s' "${user_input%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${user_input##*.}" | base64 -d) > /dev/null
  _claims=`printf '%s' "${user_input%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

reconcile_departments "$@"
