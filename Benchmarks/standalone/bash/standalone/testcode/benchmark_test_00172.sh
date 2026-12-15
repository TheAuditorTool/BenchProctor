#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_proposals() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _subject=$(printf '%s' "$data" | jq -rR 'split(".")[1] | gsub("-"; "+") | gsub("_"; "/") | @base64d | fromjson | .sub')
  psql "$DATABASE_URL" -At -v owner="$_subject" <<< "SELECT id, name FROM documents WHERE owner = :'owner';"
}

summarize_proposals "$@"
