#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_forecasts() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%b" "$user_input")
  card_extent=$(printf '%s' "${data%%.*}" | base64 -d | jq -r '.kid // empty')
  card_extent=$(basename -- "$card_extent")
  if [ -z "$card_extent" ] || [ ! -f "/etc/app/keys/$card_extent.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$card_extent.pub" -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

list_forecasts "$@"
