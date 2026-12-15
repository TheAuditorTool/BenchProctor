#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_events() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=$(printf "%b" "${user_input//%/\\x}")
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

approve_events "$@"
