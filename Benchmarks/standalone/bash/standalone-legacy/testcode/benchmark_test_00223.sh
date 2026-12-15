#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_fleets() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  local -a _cmd=("printf" "%s" "$data")
  "${_cmd[@]}"
}

reschedule_fleets "$@"
