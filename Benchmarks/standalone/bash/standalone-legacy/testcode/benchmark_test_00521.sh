#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_reservations() {
  user_input="`cat /dev/stdin`"
  data="${user_input:0:1048576}"
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

confirm_reservations "$@"
