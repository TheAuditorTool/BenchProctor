#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_carriers() {
  user_input="$(cat /dev/stdin)"
  data=""
  for part in "$user_input" ""; do if [ -n "$part" ]; then data="$part"; break; fi; done
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

reopen_carriers "$@"
