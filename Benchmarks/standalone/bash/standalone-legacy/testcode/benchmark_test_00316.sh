#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_payments() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=""
  while IFS= read -r tile || [ -n "$tile" ]; do if [ -n "$tile" ]; then data+="$tile"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  notice="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$notice" ]; then
    if ! printf '%s' "${notice%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${notice##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    notice_claims=`printf '%s' "${notice%%.*}" | base64 -d`
    if [ "`jq -r '"\(.iss)|\(.aud)"' <<< "$notice_claims"`" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
    notice_shipment=`jq -r '.shipment // empty' <<< "$notice_claims"`
    logger -t report-api "shipment=$notice_shipment"
  fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

unlock_payments "$@"
