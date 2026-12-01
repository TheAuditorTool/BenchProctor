#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00212() {
  user_input="$HTTP_REFERER"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  xsltproc --param user "'$processed'" /etc/app/user_lookup.xsl /var/data/users.xml
}

benchmark_test_00212 "$@"
