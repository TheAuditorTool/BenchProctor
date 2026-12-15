#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_parcels() {
  user_input="$HTTP_COOKIE"
  data=""
  data+="${user_input}"
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

restore_parcels "$@"
