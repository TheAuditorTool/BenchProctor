#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_purchases() {
  user_input="$HTTP_REFERER"
  data="${user_input:-default}"
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

finalize_purchases "$@"
