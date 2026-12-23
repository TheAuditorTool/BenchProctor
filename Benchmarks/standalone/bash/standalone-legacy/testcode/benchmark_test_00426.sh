#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_bookings() {
  user_input="$QUERY_STRING"
  printf -v data '%.8192s' "$user_input"
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

review_bookings "$@"
