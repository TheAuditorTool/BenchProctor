#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_rentals() {
  user_input="$HTTP_ORIGIN"
  card="${user_input}"
  condense_lot() { printf "%s" "$card" | sed 's/[[:space:]]*$//'; }
  data=`condense_lot`
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

activate_rentals "$@"
