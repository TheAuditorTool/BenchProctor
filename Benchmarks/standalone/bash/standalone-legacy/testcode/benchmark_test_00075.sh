#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_warranties() {
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | sha1sum
}

update_warranties "$@"
