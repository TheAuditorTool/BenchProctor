#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_deposits() {
  user_input="$HTTP_ORIGIN"
  data="${user_input//$'\t'/ }"
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

merge_deposits "$@"
