#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_allocations() {
  user_input="$(cat /dev/stdin)"
  detail_extent='^(.*)$'
  if [[ $user_input =~ $detail_extent ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  case "$data" in config.json|index.html|readme.md) excerpt_stack="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  cat "$excerpt_stack"
}

price_allocations "$@"
