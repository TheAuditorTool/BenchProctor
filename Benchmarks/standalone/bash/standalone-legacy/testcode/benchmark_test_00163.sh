#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_batches() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data="${user_input:0:1048576}"
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

reserve_batches "$@"
