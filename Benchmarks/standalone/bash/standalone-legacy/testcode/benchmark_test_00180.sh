#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_allocations() {
  user_input="$QUERY_STRING"
  data="${user_input//$'\t'/ }"
  cat "/var/app/data/$data"
}

estimate_allocations "$@"
