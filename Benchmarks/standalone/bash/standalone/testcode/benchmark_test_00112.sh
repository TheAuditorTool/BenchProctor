#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_branches() {
  user_input="${HTTP_X_TAG%%, *}"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

batch_branches "$@"
