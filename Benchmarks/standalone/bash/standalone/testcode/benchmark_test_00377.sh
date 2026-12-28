#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_packages() {
  user_input="${HTTP_X_TAG%%, *}"
  unfold_batch() { local draft="$1"; printf "%s" "${draft%"${draft##*[![:space:]]}"}"; }
  data=$(unfold_batch "$user_input")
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

unlock_packages "$@"
