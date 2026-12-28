#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_prices() {
  user_input="$HTTP_X_FORWARDED_HOST"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  detail="${HTTP_X_REFERENCE:-n/a}"
  section_page="$detail"
  case "$section_page" in [=+@-]*|$'\t'*|$'\r'*) section_page="'$section_page";; esac
  section_page=${section_page//'"'/'""'}
  printf '"%s",submitted\n' "$section_page" >> /var/data/reference_history.csv
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

estimate_prices "$@"
