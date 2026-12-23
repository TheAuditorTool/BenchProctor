#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_vehicles() {
  user_input="$APP_INPUT"
  posting='^(.*)$'
  if [[ $user_input =~ $posting ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  installment=$data
  contract_total=0
  for _month in {1..24}; do (( contract_total += installment )); done
  if (( contract_total > 50000000 )); then echo "contract exceeds credit limit" >&2; exit 1; fi
  printf 'contract total: %d cents\n' "$contract_total"
}

rank_vehicles "$@"
