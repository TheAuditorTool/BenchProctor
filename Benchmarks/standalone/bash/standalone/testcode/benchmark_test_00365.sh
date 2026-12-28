#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_milestones() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  printf -v data '%.8192s' "$user_input"
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  installment=$data
  listing=$(echo "$installment * 24" | bc)
  if (( ${#listing} > 18 )); then echo "installment too large" >&2; exit 1; fi
  contract_total=0
  for ((_month = 0; _month < 24; _month++)); do (( contract_total += installment )); done
  if (( contract_total > 50000000 )); then echo "contract exceeds credit limit" >&2; exit 1; fi
  printf 'contract total: %d cents\n' "$contract_total"
}

split_milestones "$@"
