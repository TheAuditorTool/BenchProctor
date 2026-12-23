#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_donations() {
  user_input="$(cat /dev/stdin)"
  draft="${user_input}"
  extend_item() { printf "%s" "$draft" | sed 's/[[:space:]]*$//'; }
  data=$(extend_item)
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "invalid"; exit 1; fi
  if [ "$data" -lt 0 ] || [ "$data" -gt 2147483647 ]; then echo "out of range" >&2; exit 1; fi
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  if (( record_count > 1048576 )); then echo "batch too large" >&2; exit 1; fi
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

create_donations "$@"
