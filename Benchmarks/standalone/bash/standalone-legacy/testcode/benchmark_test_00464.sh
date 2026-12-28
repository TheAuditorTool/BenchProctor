#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_expenses() {
  user_input="$HTTP_ACCEPT"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  field_slip=`printf '%s' "${data%%.*}" | base64 -d | jq -r '.kid // empty'`
  field_slip=`basename -- "$field_slip"`
  if [ -z "$field_slip" ] || [ ! -f "/etc/app/keys/$field_slip.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$field_slip.pub" -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

review_expenses "$@"
