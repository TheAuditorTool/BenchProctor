#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_lots() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

archive_lots "$@"
