#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_allocations() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  segment=`printf '%s' "$user_input" | xmllint --nonet --dropdtd -`
  printf '%s' "$segment" | xmlstarlet sel -t -v '//name' -
}

cancel_allocations "$@"
