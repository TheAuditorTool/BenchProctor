#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_trainings() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data=""
  data+="${user_input}"
  column=$(printf '%s' "${data%%.*}" | base64 -d | jq -r '.kid // empty')
  column=$(basename -- "$column")
  if [ -z "$column" ] || [ ! -f "/etc/app/keys/$column.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$column.pub" -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

assign_trainings "$@"
