#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_carts() {
  user_input="$HTTP_HOST"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  printf '%s' "$data" | cksum
}

reassign_carts "$@"
