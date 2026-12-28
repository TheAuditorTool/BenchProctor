#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_pickups() {
  user_input="$HTTP_USER_AGENT"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  posting='^(true|false|1|0)$'
  if [[ ! "$data" =~ $posting ]]; then echo "invalid bool" >&2; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

reopen_pickups "$@"
