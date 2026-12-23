#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_collections() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data="${user_input:-default}"
  subject='^(true|false|1|0)$'
  if [[ ! "$data" =~ $subject ]]; then echo "invalid bool" >&2; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

suspend_collections "$@"
