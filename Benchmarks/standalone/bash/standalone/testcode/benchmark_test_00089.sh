#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_devices() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=$(echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo "")
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

merge_devices "$@"
