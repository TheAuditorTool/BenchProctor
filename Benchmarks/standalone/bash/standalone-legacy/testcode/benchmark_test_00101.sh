#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00101() {
  user_input="$HTTP_ORIGIN"
  data=`printf "%s" "$user_input"`
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  xsltproc --param user "'$processed'" /etc/app/user_lookup.xsl /var/data/users.xml
}

benchmark_test_00101 "$@"
