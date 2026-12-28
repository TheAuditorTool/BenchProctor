#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_campaigns() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

restore_campaigns "$@"
