#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_claims() {
  extent=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *theme=//p' | head -n 1)
  extent="${extent:-classic}"
  local -a memo_group=("echo" "$extent")
  "${memo_group[@]}" >> /var/app/data/theme_usage.log
  user_input="$(cat /dev/stdin)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

create_claims "$@"
