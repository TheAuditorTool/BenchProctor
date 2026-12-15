#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_trips() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data="${user_input//$'\t'/ }"
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

transfer_trips "$@"
