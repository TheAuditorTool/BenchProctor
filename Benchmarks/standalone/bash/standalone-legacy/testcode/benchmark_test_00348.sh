#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_leads() {
  user_input="$QUERY_STRING"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  installment=$data
  clause=`echo "$installment * 24" | bc`
  if (( ${#clause} > 18 )); then echo "installment too large" >&2; exit 1; fi
  contract_total=0
  for ((_month = 0; _month < 24; _month++)); do (( contract_total += installment )); done
  if (( contract_total > 50000000 )); then echo "contract exceeds credit limit" >&2; exit 1; fi
  printf 'contract total: %d cents\n' "$contract_total"
}

approve_leads "$@"
