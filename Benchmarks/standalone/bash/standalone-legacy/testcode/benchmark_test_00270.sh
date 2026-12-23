#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_events() {
  user_input="$HTTP_ACCEPT"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  tile=`printf '%s' "${data%%.*}" | base64 -d | jq -r '.kid // empty'`
  tile=`basename -- "$tile"`
  if [ -z "$tile" ] || [ ! -f "/etc/app/keys/$tile.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$tile.pub" -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

reserve_events "$@"
