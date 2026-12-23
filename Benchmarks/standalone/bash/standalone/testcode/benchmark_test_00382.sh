#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_drivers() {
  user_input="$HTTP_COOKIE"
  data="${user_input:0:1048576}"
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

update_drivers "$@"
