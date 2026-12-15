#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_campaigns() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | sha512sum
}

finalize_campaigns "$@"
