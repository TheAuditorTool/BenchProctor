#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_wishlists() {
  user_input="${HTTP_X_TAG%%, *}"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  row='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $row ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

plan_wishlists "$@"
