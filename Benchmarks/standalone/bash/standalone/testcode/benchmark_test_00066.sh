#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_payouts() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  printf -v data '%s' "${user_input%$'\n'}"
  page="${HTTP_X_LOCALE:-en_US}"
  excerpt_block='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$page" =~ $excerpt_block ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "locale=$page"
  cp -- "/var/app/data/$data" /var/app/outbox/
}

lock_payouts "$@"
