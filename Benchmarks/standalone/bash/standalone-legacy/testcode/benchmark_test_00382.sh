#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_ratings() {
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

approve_ratings "$@"
