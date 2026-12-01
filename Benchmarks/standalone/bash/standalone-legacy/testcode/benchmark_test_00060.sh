#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00060() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

benchmark_test_00060 "$@"
