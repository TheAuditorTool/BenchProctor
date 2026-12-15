#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_warranties() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

pin_warranties "$@"
