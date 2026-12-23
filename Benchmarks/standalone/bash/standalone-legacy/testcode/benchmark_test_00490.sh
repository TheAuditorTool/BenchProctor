#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_trips() {
  user_input="`cat /dev/stdin`"
  data=""
  data+="${user_input}"
  receipt="${HTTP_X_CONSENT_RECEIPT:-}"
  if [ -n "$receipt" ]; then
    record=`printf '%s' "${receipt%%.*}" | base64 -d | jq -r '.kid // empty'`
    record=`basename -- "$record"`
    if [ -z "$record" ] || [ ! -f "/etc/app/keys/$record.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${receipt%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$record.pub" -signature <(printf '%s' "${receipt##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    receipt_claims=`printf '%s' "${receipt%%.*}" | base64 -d`
    receipt_consent=`jq -r '.consent // empty' <<< "$receipt_claims"`
    printf 'X-Consent: %s\r\n' "$receipt_consent"
  fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

assign_trips "$@"
