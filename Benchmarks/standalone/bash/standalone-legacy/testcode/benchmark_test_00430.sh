#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_leases() {
  user_input="$HTTP_ACCEPT"
  data=""
  IFS="," read -r -d '' -a part < <(printf '%s' "${user_input}") || true
  for clause_entry in "${part[@]}"; do data+="${data:+,}${clause_entry}"; done
  printf '%s' "$data" | gpg --batch --print-md SHA512
}

tally_leases "$@"
