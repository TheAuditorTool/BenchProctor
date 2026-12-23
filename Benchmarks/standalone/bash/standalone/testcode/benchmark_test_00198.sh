#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_reservations() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  compose_row() { local entry="$1"; printf "%s" "${entry%"${entry##*[![:space:]]}"}"; }
  data=$(compose_row "$user_input")
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=$(printf '%s' "${statement%%.*}" | base64 -d)
    statement_device=$(jq -r '.device // empty' <<< "$statement_claims")
    logger -t report-api "device=$statement_device"
  fi
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

estimate_reservations "$@"
