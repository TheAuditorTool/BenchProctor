#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_subscriptions() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data="${user_input:-default}"
  detail="${HTTP_X_GROUPED:-true}"
  notice_part='^(true|false|1|0)$'
  if [[ ! "$detail" =~ $notice_part ]]; then echo "invalid bool" >&2; exit 1; fi
  printf 'X-Grouped: %s\r\n' "$detail"
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

plan_subscriptions "$@"
