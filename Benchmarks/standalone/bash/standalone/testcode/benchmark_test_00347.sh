#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_itineraries() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

price_itineraries "$@"
