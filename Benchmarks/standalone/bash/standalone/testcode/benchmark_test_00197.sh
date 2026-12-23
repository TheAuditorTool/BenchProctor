#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_promotions() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

update_promotions "$@"
