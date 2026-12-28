#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_benefits() {
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    cell=$(printf '%s' "${statement%%.*}" | base64 -d | jq -r '.kid // empty')
    cell=$(basename -- "$cell")
    if [ -z "$cell" ] || [ ! -f "/etc/app/keys/$cell.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$cell.pub" -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=$(printf '%s' "${statement%%.*}" | base64 -d)
    statement_device=$(jq -r '.device // empty' <<< "$statement_claims")
    printf 'X-Device: %s\r\n' "$statement_device"
  fi
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  memo_part="${user_input}"
  extend_page() { printf "%s" "$memo_part" | sed 's/[[:space:]]*$//'; }
  data=$(extend_page)
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

split_benefits "$@"
