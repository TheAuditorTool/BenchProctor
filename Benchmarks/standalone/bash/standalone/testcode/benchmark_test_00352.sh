#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_ratings() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

unlock_ratings "$@"
