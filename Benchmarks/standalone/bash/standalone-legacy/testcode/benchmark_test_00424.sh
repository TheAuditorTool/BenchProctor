#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_portfolios() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

pause_portfolios "$@"
