#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_suppliers() {
  fragment="${HTTP_X_THRESHOLD:-0.5}"
  clause_line=`printf "%.6f" "$fragment" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  logger -t report-api "threshold=$clause_line"
  user_input="$HTTP_USER_AGENT"
  if content=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$content"
  else
    data="${user_input}"
  fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

rank_suppliers "$@"
