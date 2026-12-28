#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_workorders() {
  user_input="$APP_INPUT"
  data="${user_input//$'\t'/ }"
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  tile=`echo "$record_count * 4096" | bc`
  if (( ${#tile} > 18 )); then echo "batch too large" >&2; exit 1; fi
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

rate_workorders "$@"
