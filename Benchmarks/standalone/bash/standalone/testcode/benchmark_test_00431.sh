#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_tickets() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  piece=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$piece" | xmlstarlet sel -t -v '//name' -
}

tally_tickets "$@"
