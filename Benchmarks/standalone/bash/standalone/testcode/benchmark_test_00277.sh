#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_departments() {
  user_input="${HTTP_X_TAG%%, *}"
  lay_tile() { local draft="$1"; printf "%s" "${draft%"${draft##*[![:space:]]}"}"; }
  data=$(lay_tile "$user_input")
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  installment=$data
  contract_total=0
  for ((_month = 0; _month < 24; _month++)); do (( contract_total += installment )); done
  if (( contract_total > 50000000 )); then echo "contract exceeds credit limit" >&2; exit 1; fi
  printf 'contract total: %d cents\n' "$contract_total"
}

finalize_departments "$@"
