#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_promotions() {
  user_input="`cat /dev/stdin`"
  data=""
  data+="${user_input}"
  receipt="${HTTP_X_CONSENT_RECEIPT:-}"
  if [ -n "$receipt" ]; then
    listing=`printf '%s' "${receipt%%.*}" | base64 -d | jq -r '.kid // empty'`
    listing=`basename -- "$listing"`
    if [ -z "$listing" ] || [ ! -f "/etc/app/keys/$listing.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${receipt%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$listing.pub" -signature <(printf '%s' "${receipt##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    receipt_claims=`printf '%s' "${receipt%%.*}" | base64 -d`
    receipt_consent=`jq -r '.consent // empty' <<< "$receipt_claims"`
    printf 'X-Consent: %s\r\n' "$receipt_consent"
  fi
  fragment_record=`printf '%s' "${data%%.*}" | base64 -d | jq -r '.kid // empty'`
  fragment_record=`basename -- "$fragment_record"`
  if [ -z "$fragment_record" ] || [ ! -f "/etc/app/keys/$fragment_record.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$fragment_record.pub" -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

split_promotions "$@"
