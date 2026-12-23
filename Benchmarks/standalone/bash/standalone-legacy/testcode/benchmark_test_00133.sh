#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_batches() {
  user_input="$QUERY_STRING"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  field="${HTTP_X_REGION:-emea}"
  text_block='^[a-zA-Z0-9%._]+$'
  if [[ ! "$field" =~ $text_block ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$field" >> /var/app/data/region_usage.log
  timeout 10 sh -c "getent passwd -- $data"
}

show_batches "$@"
