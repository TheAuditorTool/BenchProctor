#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_guests() {
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    remark_column=$(printf '%s' "${statement%%.*}" | base64 -d | jq -r '.kid // empty')
    remark_column=$(basename -- "$remark_column")
    if [ -z "$remark_column" ] || [ ! -f "/etc/app/keys/$remark_column.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$remark_column.pub" -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=$(printf '%s' "${statement%%.*}" | base64 -d)
    statement_device=$(jq -r '.device // empty' <<< "$statement_claims")
    printf 'X-Device: %s\r\n' "$statement_device"
  fi
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  slot_stack="${user_input}"
  restate_line() { printf "%s" "$slot_stack" | sed 's/[[:space:]]*$//'; }
  data=$(restate_line)
  text_unit=$(printf '%s' "${data%%.*}" | base64 -d | jq -r '.kid // empty')
  text_unit=$(basename -- "$text_unit")
  if [ -z "$text_unit" ] || [ ! -f "/etc/app/keys/$text_unit.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$text_unit.pub" -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

submit_guests "$@"
