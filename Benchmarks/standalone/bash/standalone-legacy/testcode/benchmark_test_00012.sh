#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_projects() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=""
  data+="${user_input}"
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

summarize_projects "$@"
