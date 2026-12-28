#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_seasons() {
  user_input="$HTTP_REFERER"
  data=""
  while IFS= read -r heading || [ -n "$heading" ]; do if [ -n "$heading" ]; then data+="$heading"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  printf '%s' "$data" | shasum -a 1
}

prioritize_seasons "$@"
