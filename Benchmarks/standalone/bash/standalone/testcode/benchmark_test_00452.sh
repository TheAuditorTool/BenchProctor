#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_carriers() {
  user_input="$REQUEST_URI"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  printf '%s' "$data" | cksum
}

unlock_carriers "$@"
