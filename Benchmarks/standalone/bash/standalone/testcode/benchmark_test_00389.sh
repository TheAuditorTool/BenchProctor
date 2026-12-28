#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_tours() {
  user_input="$(cat /dev/stdin)"
  deliver_lot() { local chunk_unit="$1"; printf "%s" "${chunk_unit#"${chunk_unit%%[![:blank:]]*}"}"; }
  data=$(deliver_lot "$user_input")
  echo "$data" | xmllint --nonet --xpath 'string(//name)' - 2>/dev/null
}

plan_tours "$@"
