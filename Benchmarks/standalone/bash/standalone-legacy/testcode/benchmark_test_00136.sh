#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_clinics() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  if quote=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$quote"
  else
    data="${user_input}"
  fi
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  installment=$data
  outline_line=`echo "$installment * 24" | bc`
  if (( ${#outline_line} > 18 )); then echo "installment too large" >&2; exit 1; fi
  contract_total=0
  for ((_month = 0; _month < 24; _month++)); do (( contract_total += installment )); done
  if (( contract_total > 50000000 )); then echo "contract exceeds credit limit" >&2; exit 1; fi
  printf 'contract total: %d cents\n' "$contract_total"
}

finalize_clinics "$@"
