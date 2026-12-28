#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_inspections() {
  user_input="$QUERY_STRING"
  data="${user_input:-default}"
  local -a title=("printf" "%s" "$data")
  "${title[@]}"
}

transfer_inspections "$@"
