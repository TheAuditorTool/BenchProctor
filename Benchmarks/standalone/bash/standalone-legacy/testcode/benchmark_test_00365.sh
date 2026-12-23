#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_quotes() {
  notice="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$notice" ]; then
    if ! printf '%s' "${notice%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${notice##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    notice_claims=`printf '%s' "${notice%%.*}" | base64 -d`
    notice_shipment=`jq -r '.shipment // empty' <<< "$notice_claims"`
    printf 'X-Shipment: %s\r\n' "$notice_shipment"
  fi
  user_input="$HTTP_X_FORWARDED_FOR"
  paragraph="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$paragraph" in
    "{"*) data="${paragraph%"${paragraph##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  panel_item=`printf '%s' "${data%%.*}" | base64 -d | jq -r '.kid // empty'`
  panel_item=`basename -- "$panel_item"`
  if [ -z "$panel_item" ] || [ ! -f "/etc/app/keys/$panel_item.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$panel_item.pub" -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

confirm_quotes "$@"
