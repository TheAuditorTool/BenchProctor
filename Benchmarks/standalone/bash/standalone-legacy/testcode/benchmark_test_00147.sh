#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_vehicles() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data="${user_input:-default}"
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

detail_vehicles "$@"
