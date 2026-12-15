#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_loans() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  printf -v data '%s' "${user_input%$'\n'}"
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

publish_loans "$@"
