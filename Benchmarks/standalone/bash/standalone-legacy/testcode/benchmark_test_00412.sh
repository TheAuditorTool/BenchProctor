#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_clinics() {
  user_input="$QUERY_STRING"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  paragraph="${HTTP_X_ZOOM:-1.5}"
  segment_lot=`printf "%.6f" "$paragraph" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  printf 'X-Zoom: %s\r\n' "$segment_lot"
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

hold_clinics "$@"
