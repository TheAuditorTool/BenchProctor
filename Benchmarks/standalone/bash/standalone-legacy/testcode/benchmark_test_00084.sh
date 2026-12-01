#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00084() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  normalize() { local _v="$1"; printf "%s" "$_v" | tr -d "\r\n"; }
  data=`normalize "$user_input"`
  printf '%s' "$data" | xmllint --stream --nonet -
}

benchmark_test_00084 "$@"
