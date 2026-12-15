#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_invoices() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

approve_invoices "$@"
