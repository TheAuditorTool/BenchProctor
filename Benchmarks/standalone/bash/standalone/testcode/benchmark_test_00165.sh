#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_fulfillments() {
  user_input="${PATH_INFO#/}"
  data="${user_input:0:1048576}"
  _schema_re='^[]a-zA-Z0-9 "%'\''()./=[_~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

assign_fulfillments "$@"
