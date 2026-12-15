#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_agreements() {
  user_input="$HTTP_ORIGIN"
  _claims=$(printf '%s' "${user_input%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

reopen_agreements "$@"
