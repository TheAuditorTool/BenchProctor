#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_pickups() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  echo "$data" | xmllint --noent --nonet --xpath 'string(//name)' - 2>/dev/null
}

reassign_pickups "$@"
