#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_milestones() {
  user_input="$HTTP_USER_AGENT"
  data="${user_input//$'\t'/ }"
  clause="/var/app/data/$(basename -- "$data")"
  cat "$clause"
}

tally_milestones "$@"
