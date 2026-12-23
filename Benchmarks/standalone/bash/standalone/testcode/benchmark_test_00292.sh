#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_reviews() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:0:1048576}"
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

reschedule_reviews "$@"
