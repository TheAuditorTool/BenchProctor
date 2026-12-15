#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_budgets() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

cancel_budgets "$@"
