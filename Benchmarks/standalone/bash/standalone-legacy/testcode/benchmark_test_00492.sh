#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_estimates() {
  text=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *sort=//p' | head -n 1`
  text="${text:-created}"
  title_tile='^(asc|desc|name|created)$'
  if [[ ! "$text" =~ $title_tile ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$text"
  user_input="`cat /dev/stdin`"
  summary="${user_input}"
  gather_stack() { printf "%s" "$summary" | sed 's/[[:space:]]*$//'; }
  data=`gather_stack`
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

resume_estimates "$@"
