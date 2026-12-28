#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_benefits() {
  user_input="${PATH_INFO#/}"
  data=$(printf "%b" "${user_input//%/\\x}")
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

close_benefits "$@"
