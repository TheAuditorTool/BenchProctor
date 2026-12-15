#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_badges() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  _bool_re='^(true|false|1|0)$'
  if [[ ! "$data" =~ $_bool_re ]]; then echo "invalid bool" >&2; exit 1; fi
  parsed_bool="$data"
  xmlstarlet sel -t -v "//user[name='$parsed_bool']/email" /var/data/users.xml
}

transfer_badges "$@"
