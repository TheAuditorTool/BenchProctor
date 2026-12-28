#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_enrollments() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%s' "${user_input%$'\n'}"
  title="${HTTP_X_THEME:-classic}"
  sheet_strip='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$title" =~ $sheet_strip ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$title" >> /var/app/data/theme_usage.log
  heading_panel='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $heading_panel ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

estimate_enrollments "$@"
