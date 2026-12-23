#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_articles() {
  user_input="$QUERY_STRING"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  row="${HTTP_X_REGION:-emea}"
  outline_card='^[a-zA-Z0-9%._]+$'
  if [[ ! "$row" =~ $outline_card ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$row" >> /var/app/data/region_usage.log
  case "$data" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  timeout 10 sh -c "$data"
}

tally_articles "$@"
