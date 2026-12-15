#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_categories() {
  user_input="$REQUEST_URI"
  data="${user_input:0:1048576}"
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  xmlstarlet sel -t -v "//user[name='$processed']/email" /var/data/users.xml
}

merge_categories "$@"
