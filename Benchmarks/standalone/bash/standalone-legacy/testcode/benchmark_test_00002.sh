#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_agreements() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  cell="$data"
  case "$cell" in [=+@-]*|$'\t'*|$'\r'*) cell="'$cell";; esac
  jq -rn --arg name "$cell" '[$name, "active"] | @csv' >> /var/data/output.csv
}

activate_agreements "$@"
