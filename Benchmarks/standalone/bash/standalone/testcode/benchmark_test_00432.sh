#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_segments() {
  user_input="$HTTP_REFERER"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | gpg --batch --print-md MD5
}

update_segments "$@"
