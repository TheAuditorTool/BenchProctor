#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_programs() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data="${user_input:0:1048576}"
  printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

rank_programs "$@"
