#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_periods() {
  user_input="$(cat /dev/stdin)"
  data=$(echo "$user_input" | base64 -d 2>/dev/null || echo "")
  sheet='^(true|false|1|0)$'
  if [[ ! "$data" =~ $sheet ]]; then echo "invalid bool" >&2; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

submit_periods "$@"
