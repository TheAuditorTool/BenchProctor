#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_credits() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  _order=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$_order" | xmlstarlet sel -t -v '//name' -
}

list_credits "$@"
