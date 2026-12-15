#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_tickets() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data="${user_input//$'\t'/ }"
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

split_tickets "$@"
