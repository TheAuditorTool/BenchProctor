#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_donations() {
  user_input="`cat /dev/stdin`"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  echo "data" > "/var/uploads/$data"
}

finalize_donations "$@"
