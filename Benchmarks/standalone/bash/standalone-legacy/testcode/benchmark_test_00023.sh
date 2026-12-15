#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_dispatches() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

lock_dispatches "$@"
