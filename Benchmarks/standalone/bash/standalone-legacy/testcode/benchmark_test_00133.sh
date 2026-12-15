#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_segments() {
  user_input="`cat /dev/stdin`"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

archive_segments "$@"
