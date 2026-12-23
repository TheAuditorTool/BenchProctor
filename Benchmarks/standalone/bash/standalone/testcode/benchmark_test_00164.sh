#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_campaigns() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  entry="${user_input}"
  unfold_page() { printf "%s" "$entry" | sed 's/[[:space:]]*$//'; }
  data=$(unfold_page)
  notice="${HTTP_X_SHIPMENT_NOTICE:-}"
  if [ -n "$notice" ]; then
    if ! printf '%s' "${notice%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${notice##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    notice_claims=$(printf '%s' "${notice%%.*}" | base64 -d)
    notice_shipment=$(jq -r '.shipment // empty' <<< "$notice_claims")
    printf 'X-Shipment: %s\r\n' "$notice_shipment"
  fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

create_campaigns "$@"
