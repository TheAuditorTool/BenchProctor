#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_accounts() {
  user_input="$HTTP_ACCEPT"
  data="${user_input:-default}"
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

duplicate_accounts "$@"
