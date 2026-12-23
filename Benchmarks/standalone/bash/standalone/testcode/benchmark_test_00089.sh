#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_plans() {
  user_input="${HTTP_X_TAG%%, *}"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  subject="${HTTP_X_THRESHOLD:-0.5}"
  topic_tile=$(printf "%.6f" "$subject" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  printf 'X-Threshold: %s\r\n' "$topic_tile"
  entry=$(printf "%.6f" "$data" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  xsltproc --param user "'$entry'" /etc/app/user_lookup.xsl /var/data/users.xml
}

reopen_plans "$@"
