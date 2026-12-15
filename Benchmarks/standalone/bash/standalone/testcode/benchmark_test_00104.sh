#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_kits() {
  user_input="$REQUEST_URI"
  printf -v data '%.8192s' "$user_input"
  echo "data" > "/var/uploads/$data"
}

reserve_kits "$@"
