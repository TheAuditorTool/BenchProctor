#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_benefits() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _kid=`printf '%s' "${data%%.*}" | base64 -d | jq -r '.kid // empty'`
  _kid=`basename -- "$_kid"`
  if [ -z "$_kid" ] || [ ! -f "/etc/app/keys/$_kid.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$_kid.pub" -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

approve_benefits "$@"
