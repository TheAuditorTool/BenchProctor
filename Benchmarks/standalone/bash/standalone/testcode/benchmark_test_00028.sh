#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_wishlists() {
  user_input="$HTTP_X_FORWARDED_FOR"
  heading="${user_input}"
  extend_unit() { printf "%s" "$heading" | sed 's/[[:space:]]*$//'; }
  data=$(extend_unit)
  printf '%s' "$data" | sha512sum
}

extend_wishlists "$@"
