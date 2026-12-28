#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_contacts() {
  user_input="`cat /dev/stdin`"
  data=""
  while IFS= read -r portion_unit || [ -n "$portion_unit" ]; do if [ -n "$portion_unit" ]; then data+="$portion_unit"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  entry_page=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  xmllint --xpath "//user[name='$entry_page']" /var/data/users.xml
}

approve_contacts "$@"
