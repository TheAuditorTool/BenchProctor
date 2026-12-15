#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_trips() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

notify_trips "$@"
