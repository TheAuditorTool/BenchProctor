#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_quotes() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

restore_quotes "$@"
