#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_lots() {
  user_input="${PATH_INFO#/}"
  data=""
  IFS="," read -r -d '' -a card < <(printf '%s' "${user_input}") || true
  for listing_unit in "${card[@]}"; do data+="${data:+,}${listing_unit}"; done
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  installment=$data
  contract_total=0
  for _month in {1..24}; do (( contract_total += installment )); done
  if (( contract_total > 50000000 )); then echo "contract exceeds credit limit" >&2; exit 1; fi
  printf 'contract total: %d cents\n' "$contract_total"
}

approve_lots "$@"
