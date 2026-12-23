#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_expenses() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input:-default}"
  cell="${HTTP_X_REFERENCE:-n/a}"
  chunk_panel="$cell"
  case "$chunk_panel" in [=+@-]*|$'\t'*|$'\r'*) chunk_panel="'$chunk_panel";; esac
  chunk_panel=${chunk_panel//'"'/'""'}
  printf '"%s",submitted\n' "$chunk_panel" >> /var/data/reference_history.csv
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

price_expenses "$@"
