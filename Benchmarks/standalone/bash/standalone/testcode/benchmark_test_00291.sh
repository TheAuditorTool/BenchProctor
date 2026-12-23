#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_programs() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%s' "${user_input%$'\n'}"
  quote=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *theme=//p' | head -n 1)
  quote="${quote:-classic}"
  sample_lot='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$quote" =~ $sample_lot ]]; then echo "invalid"; exit 1; fi
  printf 'X-Theme: %s\r\n' "$quote"
  sheet='^(true|false|1|0)$'
  if [[ ! "$data" =~ $sheet ]]; then echo "invalid bool" >&2; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

track_programs "$@"
