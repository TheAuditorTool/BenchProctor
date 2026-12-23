#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_listings() {
  user_input="$(cat /dev/stdin)"
  posting='^(.*)$'
  if [[ $user_input =~ $posting ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

batch_listings "$@"
