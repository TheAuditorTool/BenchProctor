#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_dispatches() {
  user_input="$APP_INPUT"
  data=""
  data+="${user_input}"
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

suspend_dispatches "$@"
