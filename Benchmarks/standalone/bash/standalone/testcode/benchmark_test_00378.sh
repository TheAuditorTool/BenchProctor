#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_itineraries() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  printf -v data '%s' "${user_input%$'\n'}"
  topic="$data"
  case "$topic" in [=+@-]*|$'\t'*|$'\r'*) topic="'$topic";; esac
  topic=${topic//'"'/'""'}
  printf '"%s"\n' "$topic" "active" | paste -sd, - >> /var/data/output.csv
}

rank_itineraries "$@"
