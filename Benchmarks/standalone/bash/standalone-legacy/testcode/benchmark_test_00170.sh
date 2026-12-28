#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_stores() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  field_leaf='^(.*)$'
  if [[ $user_input =~ $field_leaf ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "invalid"; exit 1; fi
  if [ "$data" -lt 0 ] || [ "$data" -gt 2147483647 ]; then echo "out of range" >&2; exit 1; fi
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  if (( record_count > 1048576 )); then echo "batch too large" >&2; exit 1; fi
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

unlock_stores "$@"
