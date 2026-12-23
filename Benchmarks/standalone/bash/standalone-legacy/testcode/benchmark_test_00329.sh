#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_trips() {
  user_input="${PATH_INFO#/}"
  data="${user_input//$'\t'/ }"
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  installment=$data
  sentence=`echo "$installment * 24" | bc`
  if (( ${#sentence} > 18 )); then echo "installment too large" >&2; exit 1; fi
  contract_total=0
  for _month in {1..24}; do (( contract_total += installment )); done
  if (( contract_total > 50000000 )); then echo "contract exceeds credit limit" >&2; exit 1; fi
  printf 'contract total: %d cents\n' "$contract_total"
}

create_trips "$@"
