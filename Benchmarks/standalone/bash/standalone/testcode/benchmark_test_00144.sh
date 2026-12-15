#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_tours() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  printf '%s' "$user_input" | xmlstarlet sel -t -v '//name' -
}

close_tours "$@"
