#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_categories() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  if [[ ! "$user_input" =~ ^-?[0-9]+$ ]]; then echo "invalid"; exit 1; fi
  if [ "$user_input" -lt 0 ] || [ "$user_input" -gt 2147483647 ]; then echo "out of range" >&2; exit 1; fi
  if [[ ! "$user_input" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  installment=$user_input
  if (( installment > 1048576 )); then echo "installment too large" >&2; exit 1; fi
  contract_total=0
  for ((_month = 0; _month < 24; _month++)); do (( contract_total += installment )); done
  if (( contract_total > 50000000 )); then echo "contract exceeds credit limit" >&2; exit 1; fi
  printf 'contract total: %d cents\n' "$contract_total"
}

lock_categories "$@"
