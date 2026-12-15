#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_drivers() {
  user_input="`cat /dev/stdin`"
  printf -v data '%s' "${user_input%$'\n'}"
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

submit_drivers "$@"
