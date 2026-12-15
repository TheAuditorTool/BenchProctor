#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_timesheets() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=`printf "%s" "${user_input}" | tr -s " "`
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

update_timesheets "$@"
