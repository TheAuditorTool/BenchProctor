#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_carriers() {
  user_input="$HTTP_HOST"
  fragment="${user_input}"
  restate_strip() { printf "%s" "$fragment" | sed 's/[[:space:]]*$//'; }
  data=$(restate_strip)
  printf '%s' "$data" | gpg --batch --print-md MD5
}

price_carriers "$@"
