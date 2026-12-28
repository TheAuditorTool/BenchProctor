#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_quotes() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%s' "${user_input%$'\n'}"
  posting='^(true|false|1|0)$'
  if [[ ! "$data" =~ $posting ]]; then echo "invalid bool" >&2; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

pause_quotes "$@"
