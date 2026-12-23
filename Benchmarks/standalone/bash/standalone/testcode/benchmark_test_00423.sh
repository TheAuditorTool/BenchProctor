#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_rosters() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=$(printf "%b" "${user_input//%/\\x}")
  echo -n "$data" | sha256sum
}

close_rosters "$@"
