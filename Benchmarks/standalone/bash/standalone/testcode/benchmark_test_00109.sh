#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_enrollments() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data="${user_input//$'\t'/ }"
  fragment=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$fragment" | xsltproc --nonet /etc/app/order_summary.xsl -
}

reschedule_enrollments "$@"
