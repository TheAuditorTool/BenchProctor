#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_seasons() {
  user_input="$HTTP_X_FORWARDED_FOR"
  portion="${user_input}"
  arrange_item() { printf "%s" "$portion" | sed 's/[[:space:]]*$//'; }
  data=$(arrange_item)
  printf '%s' "$data" | sha1sum
}

split_seasons "$@"
