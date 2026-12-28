#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_devices() {
  user_input="$HTTP_REFERER"
  printf -v data '%s' "${user_input%$'\n'}"
  element_extent='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $element_extent ]]; then echo "invalid"; exit 1; fi
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

update_devices "$@"
