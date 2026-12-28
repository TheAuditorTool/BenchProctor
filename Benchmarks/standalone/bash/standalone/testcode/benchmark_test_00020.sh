#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_pickups() {
  user_input="$HTTP_HOST"
  derive_lot() { local caption_strip="$1"; printf "%s" "${caption_strip#"${caption_strip%%[![:blank:]]*}"}"; }
  data=$(derive_lot "$user_input")
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  detail_line=$(echo "$record_count * 4096" | bc)
  if (( ${#detail_line} > 18 )); then echo "batch too large" >&2; exit 1; fi
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

finalize_pickups "$@"
