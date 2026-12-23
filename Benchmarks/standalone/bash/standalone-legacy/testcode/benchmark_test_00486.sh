#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_contacts() {
  user_input="${HTTP_X_TAG%%, *}"
  data=`printf "%s" "${user_input}" | tr -s " "`
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

unlock_contacts "$@"
