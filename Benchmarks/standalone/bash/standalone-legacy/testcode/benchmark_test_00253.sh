#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_jobs() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  printf -v data '%.8192s' "$user_input"
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

track_jobs "$@"
