#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_plans() {
  user_input="`cat /dev/stdin`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

close_plans "$@"
