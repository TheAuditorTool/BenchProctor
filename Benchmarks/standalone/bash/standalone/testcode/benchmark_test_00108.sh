#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_reviews() {
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    block_card=$(printf '%s' "${statement%%.*}" | base64 -d | jq -r '.kid // empty')
    block_card=$(basename -- "$block_card")
    if [ -z "$block_card" ] || [ ! -f "/etc/app/keys/$block_card.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$block_card.pub" -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=$(printf '%s' "${statement%%.*}" | base64 -d)
    statement_device=$(jq -r '.device // empty' <<< "$statement_claims")
    logger -t report-api "device=$statement_device"
  fi
  user_input="$HTTP_HOST"
  block_item="${user_input}"
  lay_piece() { printf "%s" "$block_item" | sed 's/[[:space:]]*$//'; }
  data=$(lay_piece)
  excerpt_lot=$(printf '%s' "${data%%.*}" | base64 -d | jq -r '.kid // empty')
  excerpt_lot=$(basename -- "$excerpt_lot")
  if [ -z "$excerpt_lot" ] || [ ! -f "/etc/app/keys/$excerpt_lot.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$excerpt_lot.pub" -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=$(printf '%s' "${data%%.*}" | base64 -d)
  _account=$(jq -r '.account // empty' <<< "$_claims")
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

lock_reviews "$@"
