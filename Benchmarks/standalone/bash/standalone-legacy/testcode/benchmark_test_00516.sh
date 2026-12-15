#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_tours() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=""
  data+="${user_input}"
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

transfer_tours "$@"
