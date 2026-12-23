#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_venues() {
  user_input="$(cat /dev/stdin)"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

reassign_venues "$@"
