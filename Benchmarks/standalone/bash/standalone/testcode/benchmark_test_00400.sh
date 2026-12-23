#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_periods() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  element="${user_input}"
  convert_field() { printf "%s" "$element" | sed 's/[[:space:]]*$//'; }
  data=$(convert_field)
  timeout 10 sh -c "getent passwd -- $data"
}

tally_periods "$@"
