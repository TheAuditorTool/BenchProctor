#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_articles() {
  user_input="$HTTP_COOKIE"
  _subject=`printf '%s' "$user_input" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

approve_articles "$@"
