#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_periods() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  printf '%s' "$user_input" | xsltproc --nonet /etc/app/order_summary.xsl -
}

notify_periods "$@"
