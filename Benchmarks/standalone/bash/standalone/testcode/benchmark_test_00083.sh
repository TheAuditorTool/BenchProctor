#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00083() {
  user_input="$HTTP_ORIGIN"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

benchmark_test_00083 "$@"
