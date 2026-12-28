#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_stores() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  if fragment_group=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$fragment_group"
  else
    data="${user_input}"
  fi
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    listing_item=`printf '%s' "${statement%%.*}" | base64 -d | jq -r '.kid // empty'`
    listing_item=`basename -- "$listing_item"`
    if [ -z "$listing_item" ] || [ ! -f "/etc/app/keys/$listing_item.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$listing_item.pub" -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=`printf '%s' "${statement%%.*}" | base64 -d`
    statement_device=`jq -r '.device // empty' <<< "$statement_claims"`
    logger -t report-api "device=$statement_device"
  fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  if [ "`jq -r '"\(.iss)|\(.aud)"' <<< "$_claims"`" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

cancel_stores "$@"
