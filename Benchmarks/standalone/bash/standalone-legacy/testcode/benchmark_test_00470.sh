#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_payouts() {
  user_input="`cat /dev/stdin`"
  if [[ ! "$user_input" =~ ^-?[0-9]+$ ]]; then echo "invalid"; exit 1; fi
  if [ "$user_input" -lt 0 ] || [ "$user_input" -gt 2147483647 ]; then echo "out of range" >&2; exit 1; fi
  if [[ ! "$user_input" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$user_input
  if (( record_count > 1048576 )); then echo "batch too large" >&2; exit 1; fi
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

publish_payouts "$@"
