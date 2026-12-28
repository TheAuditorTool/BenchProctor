#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_wishlists() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  printf '%s' "$user_input" | xmlstarlet sel -t -v '//name' -
}

close_wishlists "$@"
