#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_visits() {
  user_input="$HTTP_HOST"
  printf -v data '%s' "${user_input%$'\n'}"
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

reopen_visits "$@"
