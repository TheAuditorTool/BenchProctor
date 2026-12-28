#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_coupons() {
  receipt="${HTTP_X_CONSENT_RECEIPT:-}"
  if [ -n "$receipt" ]; then
    outline=`printf '%s' "${receipt%%.*}" | base64 -d | jq -r '.kid // empty'`
    outline=`basename -- "$outline"`
    if [ -z "$outline" ] || [ ! -f "/etc/app/keys/$outline.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${receipt%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$outline.pub" -signature <(printf '%s' "${receipt##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    receipt_claims=`printf '%s' "${receipt%%.*}" | base64 -d`
    receipt_consent=`jq -r '.consent // empty' <<< "$receipt_claims"`
    logger -t report-api "consent=$receipt_consent"
  fi
  user_input="$HTTP_USER_AGENT"
  data=`printf "%s" "${user_input}" | tr -s " "`
  printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

settle_coupons "$@"
