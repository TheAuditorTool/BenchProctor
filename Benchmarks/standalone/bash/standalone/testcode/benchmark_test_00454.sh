#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_subscriptions() {
  user_input="$(cat /dev/stdin)"
  part="${user_input}"
  unfold_slip() { printf "%s" "$part" | sed 's/[[:space:]]*$//'; }
  data=$(unfold_slip)
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

track_subscriptions "$@"
