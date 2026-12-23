#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_timesheets() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data=""
  for remark in "$user_input" ""; do if [ -n "$remark" ]; then data="$remark"; break; fi; done
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  phrase_part=$(echo "$record_count * 4096" | bc)
  if (( ${#phrase_part} > 18 )); then echo "batch too large" >&2; exit 1; fi
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

reserve_timesheets "$@"
