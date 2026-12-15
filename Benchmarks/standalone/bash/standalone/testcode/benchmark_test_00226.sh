#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_contracts() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=$(echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo "")
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

reopen_contracts "$@"
