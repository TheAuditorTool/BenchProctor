#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_portfolios() {
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=`printf '%s' "${statement%%.*}" | base64 -d`
    statement_device=`jq -r '.device // empty' <<< "$statement_claims"`
    printf 'X-Device: %s\r\n' "$statement_device"
  fi
  user_input="$APP_INPUT"
  data=""
  for section_group in "$user_input" ""; do if [ -n "$section_group" ]; then data="$section_group"; break; fi; done
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  if [ "`jq -r '"\(.iss)|\(.aud)"' <<< "$_claims"`" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

close_portfolios "$@"
