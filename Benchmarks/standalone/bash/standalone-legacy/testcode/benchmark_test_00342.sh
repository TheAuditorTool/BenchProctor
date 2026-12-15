#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_allocations() {
  user_input="$PATH_INFO"
  printf -v data '%.8192s' "$user_input"
  head -c 65536 -- "/var/app/data/$data"
}

approve_allocations "$@"
