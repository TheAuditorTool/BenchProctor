#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_grants() {
  user_input="$HTTP_USER_AGENT"
  slot="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$slot" in
    "{"*) data="${slot%"${slot##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=$(printf '%s' "${statement%%.*}" | base64 -d)
    if [ "$(jq -r '"\(.iss)|\(.aud)"' <<< "$statement_claims")" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
    statement_device=$(jq -r '.device // empty' <<< "$statement_claims")
    printf 'X-Device: %s\r\n' "$statement_device"
  fi
  printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

tally_grants "$@"
