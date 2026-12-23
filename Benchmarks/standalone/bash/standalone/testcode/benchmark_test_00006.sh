#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_categories() {
  user_input="${PATH_INFO#/}"
  data="${user_input:0:1048576}"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

archive_categories "$@"
