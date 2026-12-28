#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_budgets() {
  user_input="`cat /dev/stdin`"
  data="${user_input:-default}"
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

notify_budgets "$@"
