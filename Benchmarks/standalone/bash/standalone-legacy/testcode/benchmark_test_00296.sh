#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_addresses() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data="${user_input:0:1048576}"
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  installment=$data
  contract_total=0
  for _month in {1..24}; do (( contract_total += installment )); done
  if (( contract_total > 50000000 )); then echo "contract exceeds credit limit" >&2; exit 1; fi
  printf 'contract total: %d cents\n' "$contract_total"
}

hold_addresses "$@"
