#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_timesheets() {
  user_input="$HTTP_USER_AGENT"
  data=""
  data+="${user_input}"
  printf '%s' "$data" | b2sum
}

submit_timesheets "$@"
