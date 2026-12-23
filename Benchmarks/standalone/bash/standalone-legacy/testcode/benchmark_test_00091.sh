#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_registrations() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  part='^(asc|desc|name|created)$'
  if [[ ! "$user_input" =~ $part ]]; then echo "invalid"; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$user_input']/email" /var/data/users.xml
}

close_registrations "$@"
