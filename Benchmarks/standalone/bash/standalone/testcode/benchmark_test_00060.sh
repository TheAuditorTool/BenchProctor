#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_stores() {
  user_input="$HTTP_ACCEPT"
  printf -v data '%.8192s' "$user_input"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  rm -f "/var/app/data/$processed"
}

reconcile_stores "$@"
