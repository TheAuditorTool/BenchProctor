#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_projects() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  while IFS= read -r segment || [ -n "$segment" ]; do if [ -n "$segment" ]; then data+="$segment"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

rank_projects "$@"
