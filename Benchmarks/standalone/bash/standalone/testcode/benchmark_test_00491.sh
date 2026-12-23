#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_transfers() {
  user_input="$(cat /dev/stdin)"
  quote='^(.*)$'
  if [[ $user_input =~ $quote ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

lock_transfers "$@"
