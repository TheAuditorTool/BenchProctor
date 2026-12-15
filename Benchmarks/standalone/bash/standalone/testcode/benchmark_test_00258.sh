#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_visits() {
  user_input="$HTTP_ACCEPT"
  printf -v data '%.8192s' "$user_input"
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

rate_visits "$@"
