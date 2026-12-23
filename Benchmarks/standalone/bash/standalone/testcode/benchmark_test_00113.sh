#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_appointments() {
  user_input="$HTTP_X_FORWARDED_HOST"
  printf -v data '%s' "${user_input%$'\n'}"
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

estimate_appointments "$@"
