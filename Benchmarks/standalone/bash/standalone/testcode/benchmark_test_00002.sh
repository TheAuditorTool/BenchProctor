#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_menus() {
  user_input="$HTTP_ACCEPT"
  posting="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$posting" in
    "{"*) data="${posting%"${posting##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

pause_menus "$@"
