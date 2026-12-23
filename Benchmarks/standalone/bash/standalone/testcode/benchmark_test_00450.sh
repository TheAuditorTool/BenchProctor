#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_articles() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:-default}"
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

create_articles "$@"
