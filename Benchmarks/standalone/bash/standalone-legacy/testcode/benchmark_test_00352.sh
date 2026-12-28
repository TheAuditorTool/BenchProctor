#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_parcels() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

pin_parcels "$@"
