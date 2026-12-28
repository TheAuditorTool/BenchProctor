#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_expenses() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data="${user_input:0:1048576}"
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

estimate_expenses "$@"
