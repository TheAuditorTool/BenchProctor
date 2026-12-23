#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_promotions() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data=""
  for topic in "$user_input" ""; do if [ -n "$topic" ]; then data="$topic"; break; fi; done
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

restore_promotions "$@"
