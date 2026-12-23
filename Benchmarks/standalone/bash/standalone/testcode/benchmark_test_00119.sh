#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_subscriptions() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data="${user_input//$'\t'/ }"
  piece=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$piece" | xsltproc --nonet /etc/app/order_summary.xsl -
}

schedule_subscriptions "$@"
