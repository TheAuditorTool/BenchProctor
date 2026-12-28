#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_periods() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  printf -v data '%s' "${user_input%$'\n'}"
  listing="$data"
  case "$listing" in [=+@-]*|$'\t'*|$'\r'*) listing="'$listing";; esac
  jq -rn --arg name "$listing" '[$name, "active"] | @csv' >> /var/data/output.csv
}

show_periods "$@"
