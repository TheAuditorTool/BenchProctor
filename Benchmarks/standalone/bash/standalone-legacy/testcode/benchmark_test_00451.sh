#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_refunds() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

review_refunds "$@"
