#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_wishlists() {
  user_input="$(cat /dev/stdin)"
  jq -rn --arg name "$user_input" '[$name, "active"] | @csv' >> /var/data/output.csv
}

prioritize_wishlists "$@"
