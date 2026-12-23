#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_jobs() {
  user_input="`cat /dev/stdin`"
  printf -v data '%s' "${user_input%$'\n'}"
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

notify_jobs "$@"
