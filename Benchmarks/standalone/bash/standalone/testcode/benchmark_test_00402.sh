#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_periods() {
  user_input="$(cat /dev/stdin)"
  data=""
  IFS="," read -r -d '' -a remark < <(printf '%s' "${user_input}") || true
  for quote_sheet in "${remark[@]}"; do data+="${data:+,}${quote_sheet}"; done
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

reschedule_periods "$@"
