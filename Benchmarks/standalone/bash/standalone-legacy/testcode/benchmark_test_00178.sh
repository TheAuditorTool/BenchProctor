#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_enrollments() {
  user_input="$HTTP_USER_AGENT"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

notify_enrollments "$@"
