#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_jobs() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

settle_jobs "$@"
