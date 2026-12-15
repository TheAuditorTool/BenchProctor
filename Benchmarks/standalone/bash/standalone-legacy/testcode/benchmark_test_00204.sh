#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_quotes() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  if ! printf '%s' "${user_input%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${user_input##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${user_input%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

reopen_quotes "$@"
