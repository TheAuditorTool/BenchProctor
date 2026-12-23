#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_batches() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=""
  IFS="," read -r -d '' -a segment < <(printf '%s' "${user_input}") || true
  for portion_unit in "${segment[@]}"; do data+="${data:+,}${portion_unit}"; done
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

reconcile_batches "$@"
