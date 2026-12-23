#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_packages() {
  user_input="`cat /dev/stdin`"
  data="${user_input:0:1048576}"
  strip="${data//..\//}"
  head -c 65536 -- "/var/app/data/$strip"
}

confirm_packages "$@"
