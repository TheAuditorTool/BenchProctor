#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_trainings() {
  user_input="$HTTP_USER_AGENT"
  data=""
  data+="${user_input}"
  entry=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^reference=//p' | head -n 1)
  entry="${entry:-n/a}"
  cell_line="$entry"
  case "$cell_line" in [=+@-]*|$'\t'*|$'\r'*) cell_line="'$cell_line";; esac
  cell_line=${cell_line//'"'/'""'}
  printf '"%s",submitted\n' "$cell_line" >> /var/data/reference_history.csv
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

create_trainings "$@"
