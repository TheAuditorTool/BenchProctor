#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_tasks() {
  user_input="$(cat /dev/stdin)"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  _order=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$_order" | xmlstarlet sel -t -v '//name' -
}

summarize_tasks "$@"
