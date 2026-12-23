#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_milestones() {
  user_input="$(cat /dev/stdin)"
  panel="${user_input}"
  derive_strip() { printf "%s" "$panel" | sed 's/[[:space:]]*$//'; }
  data=$(derive_strip)
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

update_milestones "$@"
