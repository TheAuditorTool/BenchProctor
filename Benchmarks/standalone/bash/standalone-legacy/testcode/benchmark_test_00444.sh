#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_pickups() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data="${user_input:0:1048576}"
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

split_pickups "$@"
