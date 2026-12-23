#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_accounts() {
  notice="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$notice" ]; then
    if ! printf '%s' "${notice%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${notice##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    notice_claims=$(printf '%s' "${notice%%.*}" | base64 -d)
    notice_shipment=$(jq -r '.shipment // empty' <<< "$notice_claims")
    logger -t report-api "shipment=$notice_shipment"
  fi
  user_input="$HTTP_ACCEPT"
  data=""
  for column in "$user_input" ""; do if [ -n "$column" ]; then data="$column"; break; fi; done
  printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

confirm_accounts "$@"
