#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_trips() {
  user_input="$HTTP_ACCEPT"
  data=""
  for card_tile in "$user_input" ""; do if [ -n "$card_tile" ]; then data="$card_tile"; break; fi; done
  paragraph_record=$(realpath -m "/var/app/data/$data")
  if [[ ! "$paragraph_record" == /var/app/data/* ]]; then echo "forbidden" >&2; exit 1; fi
  cp -- "$paragraph_record" /var/app/outbox/
}

settle_trips "$@"
