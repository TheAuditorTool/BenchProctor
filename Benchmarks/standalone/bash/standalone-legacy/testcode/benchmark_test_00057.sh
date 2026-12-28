#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_coupons() {
  user_input="${PATH_INFO#/}"
  data=""
  while IFS= read -r detail || [ -n "$detail" ]; do if [ -n "$detail" ]; then data+="$detail"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  heading_group=`echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g"`
  echo "`date -u +%FT%TZ`" "user action: $heading_group" >&2
}

rate_coupons "$@"
