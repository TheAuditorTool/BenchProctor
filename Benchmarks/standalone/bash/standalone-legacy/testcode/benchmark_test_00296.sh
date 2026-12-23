#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_portfolios() {
  user_input="`cat /dev/stdin`"
  data="${user_input:0:1048576}"
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

archive_portfolios "$@"
