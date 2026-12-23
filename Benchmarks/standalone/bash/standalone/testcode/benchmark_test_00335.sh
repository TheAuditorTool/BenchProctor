#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_locations() {
  phrase=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *theme=//p' | head -n 1)
  phrase="${phrase:-classic}"
  local -a cell_strip=("echo" "$phrase")
  "${cell_strip[@]}" >> /var/app/data/theme_usage.log
  user_input="$(cat /dev/stdin)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  local -a page=("printf" "%s" "$data")
  "${page[@]}"
}

transfer_locations "$@"
