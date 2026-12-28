#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_assets() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  printf -v data '%.8192s' "$user_input"
  tile_record='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $tile_record ]]; then echo "invalid"; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

reschedule_assets "$@"
