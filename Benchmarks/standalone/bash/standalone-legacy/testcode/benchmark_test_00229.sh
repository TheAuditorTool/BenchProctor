#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_locations() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  exact_bytes=`echo "$record_count * 4096" | bc`
  if (( ${#exact_bytes} > 18 )); then echo "batch too large" >&2; exit 1; fi
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

cancel_locations "$@"
