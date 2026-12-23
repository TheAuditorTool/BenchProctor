#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_receipts() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:0:1048576}"
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

track_receipts "$@"
