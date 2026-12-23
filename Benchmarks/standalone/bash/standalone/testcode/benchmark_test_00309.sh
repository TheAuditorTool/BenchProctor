#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_loans() {
  template="${HTTP_X_TEMPLATE:-readme.md}"
  template_checked_path=$(realpath -m "/var/app/data/$template")
  if [[ ! "$template_checked_path" == /var/app/data/* ]]; then echo "forbidden"; exit 1; fi
  wc -c < "$template_checked_path" >> /var/app/data/template_usage.log
  user_input="$(cat /dev/stdin)"
  clause='^(.*)$'
  if [[ $user_input =~ $clause ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  memo_line="/var/app/data/$(basename -- "$data")"
  cp -- "$memo_line" /var/app/outbox/
}

detail_loans "$@"
