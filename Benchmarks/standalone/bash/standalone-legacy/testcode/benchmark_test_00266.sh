#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_memberships() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  if piece_part=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$piece_part"
  else
    data="${user_input}"
  fi
  element_panel=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$element_panel" | xmlstarlet sel -t -v '//name' -
}

activate_memberships "$@"
