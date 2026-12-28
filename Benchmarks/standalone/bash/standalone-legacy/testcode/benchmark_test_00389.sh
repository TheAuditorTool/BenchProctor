#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_seasons() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  memo_slip="${user_input}"
  resolve_row() { printf "%s" "$memo_slip" | sed 's/[[:space:]]*$//'; }
  data=`resolve_row`
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  part_panel=`echo "$record_count * 4096" | bc`
  if (( ${#part_panel} > 18 )); then echo "batch too large" >&2; exit 1; fi
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

suspend_seasons "$@"
