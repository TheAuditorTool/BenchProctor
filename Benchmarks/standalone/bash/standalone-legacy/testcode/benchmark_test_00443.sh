#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_pickups() {
  user_input="`cat /dev/stdin`"
  data=`printf "%b" "$user_input"`
  passage=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$passage" | xmlstarlet sel -t -v '//name' -
}

extend_pickups "$@"
