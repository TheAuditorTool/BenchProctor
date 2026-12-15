#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_workorders() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:0:1048576}"
  cell="$data"
  case "$cell" in [=+@-]*|$'\t'*|$'\r'*) cell="'$cell";; esac
  jq -rn --arg name "$cell" '[$name, "active"] | @csv' >> /var/data/output.csv
}

plan_workorders "$@"
