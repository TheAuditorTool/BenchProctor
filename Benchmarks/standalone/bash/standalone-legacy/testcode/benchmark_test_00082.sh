#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_vehicles() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$data"
}

extend_vehicles "$@"
