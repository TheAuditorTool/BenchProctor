#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_invoices() {
  user_input="${PATH_INFO#/}"
  data=""
  while IFS= read -r tile || [ -n "$tile" ]; do if [ -n "$tile" ]; then data+="$tile"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

pin_invoices "$@"
