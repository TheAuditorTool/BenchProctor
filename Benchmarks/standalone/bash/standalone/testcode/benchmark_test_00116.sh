#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00116() {
  user_input="$HTTP_HOST"
  data=$(printf "%s" "$user_input")
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

benchmark_test_00116 "$@"
