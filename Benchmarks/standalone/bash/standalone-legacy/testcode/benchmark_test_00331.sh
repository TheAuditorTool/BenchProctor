#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_bookings() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  phrase='^(.*)$'
  if [[ $user_input =~ $phrase ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

reserve_bookings "$@"
