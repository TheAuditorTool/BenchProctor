#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_leads() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

activate_leads "$@"
