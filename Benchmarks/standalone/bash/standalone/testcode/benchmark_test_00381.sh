#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_registrations() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data="${user_input:0:1048576}"
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

close_registrations "$@"
