#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_rewards() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  if [[ ! "$user_input" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  installment=$user_input
  exact_total=`echo "$installment * 24" | bc`
  if (( ${#exact_total} > 18 )); then echo "installment too large" >&2; exit 1; fi
  contract_total=0
  for _month in {1..24}; do (( contract_total += installment )); done
  if (( contract_total > 50000000 )); then echo "contract exceeds credit limit" >&2; exit 1; fi
  printf 'contract total: %d cents\n' "$contract_total"
}

confirm_rewards "$@"
