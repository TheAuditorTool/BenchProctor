#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_terms() {
  user_input="${HTTP_X_TAG%%, *}"
  data=`printf "%s" "${user_input}" | tr -s " "`
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

cancel_terms "$@"
