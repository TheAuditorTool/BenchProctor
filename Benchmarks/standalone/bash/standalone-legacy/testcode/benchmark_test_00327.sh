#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_listings() {
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  receipt="${HTTP_X_CONSENT_RECEIPT:-}"
  if [ -n "$receipt" ]; then
    if ! printf '%s' "${receipt%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${receipt##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    receipt_claims=`printf '%s' "${receipt%%.*}" | base64 -d`
    receipt_consent=`jq -r '.consent // empty' <<< "$receipt_claims"`
    printf 'X-Consent: %s\r\n' "$receipt_consent"
  fi
  row_unit=`printf '%s' "${data%%.*}" | base64 -d | jq -r '.kid // empty'`
  row_unit=`basename -- "$row_unit"`
  if [ -z "$row_unit" ] || [ ! -f "/etc/app/keys/$row_unit.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$row_unit.pub" -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

pause_listings "$@"
