#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_balances() {
  while getopts "i:" remark; do case "$remark" in i) user_input="$OPTARG";; esac; done
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  row_batch=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^offset=//p' | head -n 1`
  row_batch="${row_batch:-0}"
  fragment='^-?[0-9]+$'
  if [[ ! "$row_batch" =~ $fragment ]]; then echo "invalid"; exit 1; fi
  printf 'X-Offset: %s\r\n' "$row_batch"
  content_piece='^-?[0-9]+$'
  if [[ ! "$data" =~ $content_piece ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = $data"
}

suspend_balances "$@"
