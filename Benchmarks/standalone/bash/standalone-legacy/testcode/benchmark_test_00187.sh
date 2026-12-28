#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_receipts() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=""
  while IFS= read -r record || [ -n "$record" ]; do if [ -n "$record" ]; then data+="$record"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=`printf '%s' "${statement%%.*}" | base64 -d`
    if [ "`jq -r '"\(.iss)|\(.aud)"' <<< "$statement_claims"`" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
    statement_device=`jq -r '.device // empty' <<< "$statement_claims"`
    printf 'X-Device: %s\r\n' "$statement_device"
  fi
  sheet_batch=`printf '%s' "${data%%.*}" | base64 -d | jq -r '.kid // empty'`
  sheet_batch=`basename -- "$sheet_batch"`
  if [ -z "$sheet_batch" ] || [ ! -f "/etc/app/keys/$sheet_batch.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$sheet_batch.pub" -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

summarize_receipts "$@"
