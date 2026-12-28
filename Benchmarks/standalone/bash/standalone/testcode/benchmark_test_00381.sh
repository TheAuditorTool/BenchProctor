#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_lessons() {
  user_input="$HTTP_COOKIE"
  data=""
  while IFS= read -r entry_row || [ -n "$entry_row" ]; do if [ -n "$entry_row" ]; then data+="$entry_row"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  draft_strip=$(printf "%.6f" "$data" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  xmlstarlet sel -t -v "//user[name='$draft_strip']/email" /var/data/users.xml
}

split_lessons "$@"
