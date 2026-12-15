#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_positions() {
  user_input="$HTTP_X_FORWARDED_HOST"
  printf -v data '%.8192s' "$user_input"
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

split_positions "$@"
