#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_visits() {
  user_input="${HTTP_X_TAG%%, *}"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

detail_visits "$@"
