#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_allocations() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data="${user_input//$'\t'/ }"
  cat "/var/app/data/$data"
}

rank_allocations "$@"
