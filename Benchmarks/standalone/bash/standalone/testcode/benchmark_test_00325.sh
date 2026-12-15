#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_prescriptions() {
  user_input="$HTTP_X_FORWARDED_HOST"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

archive_prescriptions "$@"
