#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_visits() {
  user_input="$HTTP_X_FORWARDED_HOST"
  summary='^(.*)$'
  if [[ $user_input =~ $summary ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  cp -- "/var/app/data/$data" /var/app/outbox/
}

archive_visits "$@"
