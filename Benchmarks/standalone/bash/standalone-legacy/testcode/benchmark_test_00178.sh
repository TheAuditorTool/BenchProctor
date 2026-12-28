#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_promotions() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

suspend_promotions "$@"
