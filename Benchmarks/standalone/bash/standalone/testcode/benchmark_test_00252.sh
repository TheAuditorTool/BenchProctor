#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_positions() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%.8192s' "$user_input"
  head -c 65536 -- "/var/app/data/$data"
}

update_positions "$@"
