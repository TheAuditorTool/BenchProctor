#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_customers() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  printf -v data '%.8192s' "$user_input"
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

confirm_customers "$@"
