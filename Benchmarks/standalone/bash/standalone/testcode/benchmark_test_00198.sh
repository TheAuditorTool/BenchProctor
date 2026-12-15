#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_collections() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

publish_collections "$@"
