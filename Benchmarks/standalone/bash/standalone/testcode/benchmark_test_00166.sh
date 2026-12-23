#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_units() {
  user_input="$HTTP_USER_AGENT"
  posting="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$posting" in
    "{"*) data="${posting%"${posting##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

track_units "$@"
