#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_dispatches() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  summary=`echo "$record_count * 4096" | bc`
  if (( ${#summary} > 18 )); then echo "batch too large" >&2; exit 1; fi
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

show_dispatches "$@"
