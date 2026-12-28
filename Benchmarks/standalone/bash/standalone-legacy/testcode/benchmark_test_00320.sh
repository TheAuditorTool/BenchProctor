#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_returns() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  piece="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$piece" in
    "{"*) data="${piece%"${piece##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  statement="${HTTP_X_DEVICE_STATEMENT:-}"
  if [ -n "$statement" ]; then
    if ! printf '%s' "${statement%%.*}" | openssl dgst -sha256 -verify /etc/app/keys/issuer.pub -signature <(printf '%s' "${statement##*.}" | base64 -d) > /dev/null; then echo "message signature invalid" >&2; exit 1; fi
    statement_claims=`printf '%s' "${statement%%.*}" | base64 -d`
    statement_device=`jq -r '.device // empty' <<< "$statement_claims"`
    printf 'X-Device: %s\r\n' "$statement_device"
  fi
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

show_returns "$@"
