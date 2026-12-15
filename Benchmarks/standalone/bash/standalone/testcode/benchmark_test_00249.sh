#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_surveys() {
  user_input="$HTTP_USER_AGENT"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  if [ "$(jq -r '"\(.iss)|\(.aud)"' <<< "$_claims")" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

estimate_surveys "$@"
