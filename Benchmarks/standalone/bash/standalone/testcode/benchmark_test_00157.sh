#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00157() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  normalize() { local _v="$1"; printf "%s" "$_v" | tr -d "\r\n"; }
  data=$(normalize "$user_input")
  checked_path=$(realpath -m "/var/app/data/$data")
  if [[ ! "$checked_path" == /var/app/data/* ]]; then echo "forbidden" >&2; exit 1; fi
  echo "data" > "$checked_path"
}

benchmark_test_00157 "$@"
