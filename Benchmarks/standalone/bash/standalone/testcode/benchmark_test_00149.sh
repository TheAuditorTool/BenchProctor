#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_proposals() {
  user_input="$HTTP_REFERER"
  data=""
  while IFS= read -r topic || [ -n "$topic" ]; do if [ -n "$topic" ]; then data+="$topic"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  printf '%s' "$data" | cksum -a blake2b
}

reassign_proposals "$@"
