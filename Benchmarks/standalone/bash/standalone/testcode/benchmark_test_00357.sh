#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_appointments() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data="${user_input//$'\t'/ }"
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

duplicate_appointments "$@"
