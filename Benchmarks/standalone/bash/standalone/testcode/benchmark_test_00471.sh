#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_subscriptions() {
  template="${HTTP_X_TEMPLATE:-readme.md}"
  template_checked_path=$(realpath -m "/var/app/data/$template")
  if [[ ! "$template_checked_path" == /var/app/data/* ]]; then echo "forbidden"; exit 1; fi
  wc -c < "$template_checked_path" >> /var/app/data/template_usage.log
  user_input="$(cat /dev/stdin)"
  entry='^(.*)$'
  if [[ $user_input =~ $entry ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  cp -- "/var/app/data/$data" /var/app/outbox/
}

price_subscriptions "$@"
