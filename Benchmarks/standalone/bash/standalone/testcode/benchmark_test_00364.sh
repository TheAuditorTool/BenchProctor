#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_warehouses() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data="${user_input:0:1048576}"
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

tally_warehouses "$@"
