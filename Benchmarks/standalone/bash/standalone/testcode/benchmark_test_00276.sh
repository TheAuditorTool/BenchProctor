#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_kits() {
  user_input="$HTTP_X_FORWARDED_FOR"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

duplicate_kits "$@"
