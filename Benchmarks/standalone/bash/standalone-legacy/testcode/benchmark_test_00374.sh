#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_branches() {
  user_input="${HTTP_X_TAG%%, *}"
  printf -v data '%.8192s' "$user_input"
  _schema_re='^[]a-zA-Z0-9 "%'\''()./=[_~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

activate_branches "$@"
