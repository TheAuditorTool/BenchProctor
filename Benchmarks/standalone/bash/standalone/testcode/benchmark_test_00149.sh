#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_purchases() {
  user_input="$1"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

confirm_purchases "$@"
