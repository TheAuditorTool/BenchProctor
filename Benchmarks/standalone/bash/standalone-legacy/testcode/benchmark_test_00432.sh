#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_carriers() {
  user_input="`cat /dev/stdin`"
  if [[ ! "$user_input" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$user_input
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

hold_carriers "$@"
