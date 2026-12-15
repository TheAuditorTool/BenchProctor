#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_warranties() {
  user_input="`cat /dev/stdin`"
  data=""
  data+="${user_input}"
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

suspend_warranties "$@"
