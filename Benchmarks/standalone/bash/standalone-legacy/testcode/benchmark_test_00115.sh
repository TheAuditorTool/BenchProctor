#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_categories() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data="${user_input//$'\t'/ }"
  _subject=`printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub'`
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

suspend_categories "$@"
