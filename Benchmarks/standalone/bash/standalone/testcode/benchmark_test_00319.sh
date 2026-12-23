#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_suppliers() {
  user_input="$HTTP_REFERER"
  if caption=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$caption"
  else
    data="${user_input}"
  fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

pin_suppliers "$@"
