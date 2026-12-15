#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_timesheets() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  printf -v data '%.8192s' "$user_input"
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

prioritize_timesheets "$@"
