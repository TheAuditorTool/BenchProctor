#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_memberships() {
  user_input="$HTTP_ORIGIN"
  data=`printf "%s" "${user_input}" | tr -s " "`
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

publish_memberships "$@"
