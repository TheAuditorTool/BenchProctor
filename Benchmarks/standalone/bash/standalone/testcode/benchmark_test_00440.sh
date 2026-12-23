#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_warranties() {
  user_input="$HTTP_HOST"
  phrase="${user_input}"
  lay_row() { printf "%s" "$phrase" | sed 's/[[:space:]]*$//'; }
  data=$(lay_row)
  printf '%s' "$data" | b2sum
}

activate_warranties "$@"
