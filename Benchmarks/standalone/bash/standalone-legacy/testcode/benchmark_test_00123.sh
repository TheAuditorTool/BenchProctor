#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_itineraries() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

schedule_itineraries "$@"
