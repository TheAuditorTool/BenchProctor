#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_carts() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  printf -v data '%s' "${user_input%$'\n'}"
  note_group="${HTTP_X_LOCALE:-en_US}"
  chunk_stack='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$note_group" =~ $chunk_stack ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "locale=$note_group"
  sample_unit="/var/app/data/$(basename -- "$data")"
  cp -- "$sample_unit" /var/app/outbox/
}

summarize_carts "$@"
