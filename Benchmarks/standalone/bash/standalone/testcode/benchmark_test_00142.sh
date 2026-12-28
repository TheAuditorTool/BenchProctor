#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_plans() {
  user_input="$HTTP_ACCEPT"
  posting=$(printf "%.6f" "$user_input" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  xmllint --xpath "//user[name='$posting']" /var/data/users.xml
}

merge_plans "$@"
