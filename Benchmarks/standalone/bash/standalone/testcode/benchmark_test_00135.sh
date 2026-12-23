#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_lots() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  phrase="${user_input}"
  restate_group() { printf "%s" "$phrase" | sed 's/[[:space:]]*$//'; }
  data=$(restate_group)
  content_panel='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $content_panel ]]; then echo "invalid"; exit 1; fi
  timeout 10 sh -c "getent passwd -- $data"
}

restore_lots "$@"
