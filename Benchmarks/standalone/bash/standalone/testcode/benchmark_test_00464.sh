#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_prescriptions() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%b" "$user_input")
  topic=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$topic" | xsltproc --nonet /etc/app/order_summary.xsl -
}

reassign_prescriptions "$@"
