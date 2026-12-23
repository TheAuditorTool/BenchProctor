#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_badges() {
  user_input="$HTTP_X_FORWARDED_FOR"
  segment='^(.*)$'
  if [[ $user_input =~ $segment ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  excerpt_panel=$(realpath -m "/var/app/data/$data")
  if [[ ! "$excerpt_panel" == /var/app/data/* ]]; then echo "forbidden"; exit 1; fi
  cp -- "$excerpt_panel" /var/app/outbox/
}

notify_badges "$@"
