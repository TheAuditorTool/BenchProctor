#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_lessons() {
  user_input="$(cat /dev/stdin)"
  data=""
  IFS="," read -r -d '' -a column < <(printf '%s' "${user_input}") || true
  for note_line in "${column[@]}"; do data+="${data:+,}${note_line}"; done
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

lock_lessons "$@"
