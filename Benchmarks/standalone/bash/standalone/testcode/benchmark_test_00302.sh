#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_pickups() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data=""
  for sentence in "$user_input" ""; do if [ -n "$sentence" ]; then data="$sentence"; break; fi; done
  cell_row='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $cell_row ]]; then echo "invalid"; exit 1; fi
  head -c 65536 -- "/var/app/data/$data"
}

approve_pickups "$@"
