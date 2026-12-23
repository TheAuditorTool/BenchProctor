#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_batches() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

activate_batches "$@"
