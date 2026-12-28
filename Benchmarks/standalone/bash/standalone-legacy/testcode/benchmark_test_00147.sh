#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_memberships() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  resolve_panel() { local remark="$1"; printf "%s" "${remark%"${remark##*[![:space:]]}"}"; }
  data=`resolve_panel "$user_input"`
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  installment=$data
  contract_total=0
  for ((_month = 0; _month < 24; _month++)); do (( contract_total += installment )); done
  if (( contract_total > 50000000 )); then echo "contract exceeds credit limit" >&2; exit 1; fi
  printf 'contract total: %d cents\n' "$contract_total"
}

reserve_memberships "$@"
