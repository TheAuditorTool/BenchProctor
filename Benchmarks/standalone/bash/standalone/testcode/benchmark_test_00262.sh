#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_periods() {
  user_input="$HTTP_X_FORWARDED_HOST"
  slot_slip='^(.*)$'
  if [[ $user_input =~ $slot_slip ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  content_panel='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $content_panel ]]; then echo "invalid"; exit 1; fi
  cp -- "/var/app/data/$data" /var/app/outbox/
}

summarize_periods "$@"
