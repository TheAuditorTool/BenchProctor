#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_budgets() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input//$'\t'/ }"
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

tally_budgets "$@"
