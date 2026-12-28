#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_events() {
  while getopts "i:" chunk; do case "$chunk" in i) user_input="$OPTARG";; esac; done
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  panel_column=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^offset=//p' | head -n 1`
  panel_column="${panel_column:-0}"
  sheet='^-?[0-9]+$'
  if [[ ! "$panel_column" =~ $sheet ]]; then echo "invalid"; exit 1; fi
  printf 'X-Offset: %s\r\n' "$panel_column"
  mysql -e "SELECT * FROM users WHERE id = $data"
}

restore_events "$@"
