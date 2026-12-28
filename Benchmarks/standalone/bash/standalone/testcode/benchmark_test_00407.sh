#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_deposits() {
  user_input="$HTTP_COOKIE"
  data=""
  while IFS= read -r slot || [ -n "$slot" ]; do if [ -n "$slot" ]; then data+="$slot"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

close_deposits "$@"
