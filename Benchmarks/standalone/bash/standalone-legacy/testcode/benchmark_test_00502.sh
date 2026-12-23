#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_leads() {
  detail="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$detail" ]; then
    if ! printf '%s' "${detail%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${detail##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    portion_slip=`printf '%s' "${detail%%.*}" | base64 -d`
    if [ "`jq -r '"\(.iss)|\(.aud)"' <<< "$portion_slip"`" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
    paragraph=`jq -r '.device // empty' <<< "$portion_slip"`
    logger -t report-api "device=$paragraph"
  fi
  user_input="$QUERY_STRING"
  collect_stack() { local quote="$1"; printf "%s" "${quote%"${quote##*[![:space:]]}"}"; }
  data=`collect_stack "$user_input"`
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

extend_leads "$@"
