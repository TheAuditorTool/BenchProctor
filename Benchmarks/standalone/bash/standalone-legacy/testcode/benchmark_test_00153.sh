#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_packages() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  if outline=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$outline"
  else
    data="${user_input}"
  fi
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    sample_entry=`printf '%s' "${statement%%.*}" | base64 -d | jq -r '.kid // empty'`
    sample_entry=`basename -- "$sample_entry"`
    if [ -z "$sample_entry" ] || [ ! -f "/etc/app/keys/$sample_entry.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$sample_entry.pub" -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=`printf '%s' "${statement%%.*}" | base64 -d`
    statement_device=`jq -r '.device // empty' <<< "$statement_claims"`
    logger -t report-api "device=$statement_device"
  fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

estimate_packages "$@"
