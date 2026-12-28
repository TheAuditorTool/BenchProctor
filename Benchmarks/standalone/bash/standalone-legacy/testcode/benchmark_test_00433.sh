#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_dispatches() {
  receipt="${HTTP_X_CONSENT_RECEIPT:-}"
  if [ -n "$receipt" ]; then
    content_group=`printf '%s' "${receipt%%.*}" | base64 -d | jq -r '.kid // empty'`
    content_group=`basename -- "$content_group"`
    if [ -z "$content_group" ] || [ ! -f "/etc/app/keys/$content_group.pub" ]; then echo "unknown signing key" >&2; exit 1; fi
    if ! printf '%s' "${receipt%%.*}" | openssl dgst -sha256 -verify "/etc/app/keys/$content_group.pub" -signature <(printf '%s' "${receipt##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    receipt_claims=`printf '%s' "${receipt%%.*}" | base64 -d`
    receipt_consent=`jq -r '.consent // empty' <<< "$receipt_claims"`
    logger -t report-api "consent=$receipt_consent"
  fi
  user_input="$HTTP_USER_AGENT"
  data=`printf "%s" "${user_input}" | tr -s " "`
  if ! printf '%s' "${data%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${data##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
  _claims=`printf '%s' "${data%%.*}" | base64 -d`
  _account=`jq -r '.account // empty' <<< "$_claims"`
  psql "$DATABASE_URL" -At -v account="$_account" <<< "SELECT id, total FROM invoices WHERE account = :'account';"
}

summarize_dispatches "$@"
