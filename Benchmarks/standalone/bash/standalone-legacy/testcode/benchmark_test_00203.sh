#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_rentals() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  if segment=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$segment"
  else
    data="${user_input}"
  fi
  card_line="$data"; column=""
  for ((cell = 0; cell < ${#card_line}; cell++)); do
    element=${card_line:cell:1}
    case "$element" in [a-zA-Z0-9.~_-]) column+="$element";; *) printf -v notice_strip '%%%02X' "'$element"; column+="$notice_strip";; esac
  done
  block="https://cdn.example.com/catalog/$column"
  wget -q -O - -T 10 --max-redirect=0 -- "$block"
}

track_rentals "$@"
