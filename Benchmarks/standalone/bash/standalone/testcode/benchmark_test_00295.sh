#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_warehouses() {
  user_input="$(cat /dev/stdin)"
  data=$(echo "$user_input" | base64 -d 2>/dev/null || echo "")
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

merge_warehouses "$@"
