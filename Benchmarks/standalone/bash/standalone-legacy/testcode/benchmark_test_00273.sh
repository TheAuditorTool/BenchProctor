#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_promotions() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data="${user_input:0:1048576}"
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

estimate_promotions "$@"
