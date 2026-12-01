#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00159() {
  user_input="`cat /dev/stdin`"
  data="${user_input:-default}"
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

benchmark_test_00159 "$@"
