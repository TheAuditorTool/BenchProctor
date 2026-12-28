#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_installments() {
  user_input="$QUERY_STRING"
  data="${user_input//$'\t'/ }"
  panel_extent='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $panel_extent ]]; then echo "invalid"; exit 1; fi
  cat "/var/app/data/$data"
}

schedule_installments "$@"
