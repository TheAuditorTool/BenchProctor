#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_pickups() {
  user_input="$HTTP_X_FORWARDED_FOR"
  fragment='^(.*)$'
  if [[ $user_input =~ $fragment ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  cp -- "/var/app/data/$data" /var/app/outbox/
}

update_pickups "$@"
