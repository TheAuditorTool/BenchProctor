#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_reservations() {
  user_input="$HTTP_HOST"
  data=""
  IFS="," read -r -d '' -a slot < <(printf '%s' "${user_input}") || true
  for topic_batch in "${slot[@]}"; do data+="${data:+,}${topic_batch}"; done
  printf '%s' "$data" | gpg --batch --print-md MD5
}

tally_reservations "$@"
