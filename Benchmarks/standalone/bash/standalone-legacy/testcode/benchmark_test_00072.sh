#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_programs() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  printf -v data '%.8192s' "$user_input"
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

approve_programs "$@"
