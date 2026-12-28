#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_campaigns() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  if segment_leaf=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$segment_leaf"
  else
    data="${user_input}"
  fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

price_campaigns "$@"
