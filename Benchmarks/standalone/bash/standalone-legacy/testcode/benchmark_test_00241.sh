#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_visits() {
  user_input="$HTTP_REFERER"
  printf -v data '%.8192s' "$user_input"
  subject_page='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $subject_page ]]; then echo "invalid"; exit 1; fi
  timeout 10 sh -c "getent passwd -- $data"
}

reschedule_visits "$@"
