#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_workorders() {
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=$(printf '%s' "${statement%%.*}" | base64 -d)
    if [ "$(jq -r '"\(.iss)|\(.aud)"' <<< "$statement_claims")" != "https://issuer.internal|orders-api" ]; then echo "message not issued for this service" >&2; exit 1; fi
    statement_device=$(jq -r '.device // empty' <<< "$statement_claims")
    logger -t report-api "device=$statement_device"
  fi
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  if summary=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$summary"
  else
    data="${user_input}"
  fi
  segment_card=$(printf '%s' "${data%%.*}" | base64 -d | jq -r '.kid // empty')
  segment_card=$(basename -- "$segment_card")
  if [ -z "$segment_card" ] || [ ! -f "/etc/app/keys/$segment_card.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$segment_card.pub" -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

prioritize_workorders "$@"
