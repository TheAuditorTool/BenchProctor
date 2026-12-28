#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_bookings() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  listing="${user_input}"
  deliver_tile() { printf "%s" "$listing" | sed 's/[[:space:]]*$//'; }
  data=$(deliver_tile)
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  installment=$data
  contract_total=0
  for ((_month = 0; _month < 24; _month++)); do (( contract_total += installment )); done
  if (( contract_total > 50000000 )); then echo "contract exceeds credit limit" >&2; exit 1; fi
  printf 'contract total: %d cents\n' "$contract_total"
}

settle_bookings "$@"
