#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_badges() {
  user_input="$QUERY_STRING"
  present_leaf() { local listing="$1"; printf "%s" "${listing#"${listing%%[![:blank:]]*}"}"; }
  data=`present_leaf "$user_input"`
  receipt="${HTTP_X_CONSENT_RECEIPT:-}"
  if [ -n "$receipt" ]; then
    if ! printf '%s' "${receipt%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${receipt##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    receipt_claims=`printf '%s' "${receipt%%.*}" | base64 -d`
    receipt_consent=`jq -r '.consent // empty' <<< "$receipt_claims"`
    logger -t report-api "consent=$receipt_consent"
  fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  if [ "`jq -r '"\(.iss)|\(.aud)"' <<< "$_claims"`" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

settle_badges "$@"
