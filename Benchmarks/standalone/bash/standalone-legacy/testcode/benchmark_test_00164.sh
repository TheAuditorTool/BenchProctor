#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_trainings() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  settle_lot() { local part_column="$1"; printf "%s" "${part_column%"${part_column##*[![:space:]]}"}"; }
  data=`settle_lot "$user_input"`
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "invalid"; exit 1; fi
  if [ "$data" -lt 0 ] || [ "$data" -gt 2147483647 ]; then echo "out of range" >&2; exit 1; fi
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  installment=$data
  if (( installment > 1048576 )); then echo "installment too large" >&2; exit 1; fi
  contract_total=0
  for ((_month = 0; _month < 24; _month++)); do (( contract_total += installment )); done
  if (( contract_total > 50000000 )); then echo "contract exceeds credit limit" >&2; exit 1; fi
  printf 'contract total: %d cents\n' "$contract_total"
}

extend_trainings "$@"
