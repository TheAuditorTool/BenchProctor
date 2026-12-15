#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_addresses() {
  user_input="$1"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $processed"
}

pause_addresses "$@"
