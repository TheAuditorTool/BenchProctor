#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_reviews() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=$(printf "%b" "${user_input//%/\\x}")
  echo -n "$data" | md5sum
}

update_reviews "$@"
