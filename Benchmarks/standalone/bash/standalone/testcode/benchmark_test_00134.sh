#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_deliveries() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data="${user_input//$'\t'/ }"
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  clause_slip=$(echo "$record_count * 4096" | bc)
  if (( ${#clause_slip} > 18 )); then echo "batch too large" >&2; exit 1; fi
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

detail_deliveries "$@"
