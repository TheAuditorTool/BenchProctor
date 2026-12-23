#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_rosters() {
  user_input="$HTTP_USER_AGENT"
  part="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$part" in
    "{"*) data="${part%"${part##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

notify_rosters "$@"
