#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_receipts() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=`printf "%b" "${user_input//%/\\\x}"`
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

pause_receipts "$@"
