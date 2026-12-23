#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_venues() {
  sheet="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$sheet" ]; then
    if ! printf '%s' "${sheet%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${sheet##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    posting_page=`printf '%s' "${sheet%%.*}" | base64 -d`
    if [ "`jq -r '"\(.iss)|\(.aud)"' <<< "$posting_page"`" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
    quote=`jq -r '.device // empty' <<< "$posting_page"`
    logger -t report-api "device=$quote"
  fi
  user_input="$QUERY_STRING"
  settle_unit() { local tile="$1"; printf "%s" "${tile%"${tile##*[![:space:]]}"}"; }
  data=`settle_unit "$user_input"`
  record=`printf '%s' "${data%%.*}" | base64 -d | jq -r '.kid // empty'`
  record=`basename -- "$record"`
  if [ -z "$record" ] || [ ! -f "/etc/app/keys/$record.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$record.pub" -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

reconcile_venues "$@"
