#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_stores() {
  user_input="$PATH_INFO"
  printf -v data '%s' "${user_input%$'\n'}"
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

confirm_stores "$@"
