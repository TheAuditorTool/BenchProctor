#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_prices() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  clause_record=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  xmlstarlet sel -t -v "//user[name='$clause_record']/email" /var/data/users.xml
}

close_prices "$@"
