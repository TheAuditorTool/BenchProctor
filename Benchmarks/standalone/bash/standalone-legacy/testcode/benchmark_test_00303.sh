#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_carriers() {
  user_input="`cat /dev/stdin`"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

merge_carriers "$@"
