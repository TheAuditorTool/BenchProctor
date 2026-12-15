#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_terms() {
  user_input="`cat /dev/stdin`"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

split_terms "$@"
