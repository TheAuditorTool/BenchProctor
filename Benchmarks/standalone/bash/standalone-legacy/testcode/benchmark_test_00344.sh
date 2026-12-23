#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_projects() {
  user_input="`cat /dev/stdin`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

submit_projects "$@"
