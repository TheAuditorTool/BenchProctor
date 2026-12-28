#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_itineraries() {
  user_input="$APP_INPUT"
  printf -v data '%.8192s' "$user_input"
  phrase="${HTTP_X_THEME:-classic}"
  paragraph_record='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$phrase" =~ $paragraph_record ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "theme=$phrase"
  listing=$(printf "%.6f" "$data" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  printf 'user action: %s\n' "$listing" | tee -a /var/app/data/audit.log > /dev/null
}

create_itineraries "$@"
