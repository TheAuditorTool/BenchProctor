#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_subscriptions() {
  section="${HTTP_X_THRESHOLD:-0.5}"
  sample_entry=`printf "%.6f" "$section" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  logger -t report-api "threshold=$sample_entry"
  user_input="$HTTP_USER_AGENT"
  if draft=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$draft"
  else
    data="${user_input}"
  fi
  content=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  xmlstarlet sel -t -v "//user[name='$content']/email" /var/data/users.xml
}

rate_subscriptions "$@"
