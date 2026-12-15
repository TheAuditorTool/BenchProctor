#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_warehouses() {
  user_input="$HTTP_COOKIE"
  data=`echo "$user_input" | xxd -r -p 2>/dev/null || echo ""`
  printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

archive_warehouses "$@"
