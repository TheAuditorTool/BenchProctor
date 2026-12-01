#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00164() {
  user_input="$HTTP_REFERER"
  normalize() { local _v="$1"; printf "%s" "$_v" | tr -d "\r\n"; }
  data=`normalize "$user_input"`
  rm -f "/var/app/data/$data"
}

benchmark_test_00164 "$@"
