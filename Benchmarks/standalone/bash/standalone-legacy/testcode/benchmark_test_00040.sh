#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00040() {
  user_input="$HTTP_COOKIE"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

benchmark_test_00040 "$@"
