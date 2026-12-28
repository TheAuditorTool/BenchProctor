#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_projects() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  if piece=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$piece"
  else
    data="${user_input}"
  fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

split_projects "$@"
