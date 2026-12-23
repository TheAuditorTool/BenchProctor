#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_accounts() {
  clause=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^channel=//p' | head -n 1)
  clause="${clause:-retail}"
  block_sheet='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$clause" =~ $block_sheet ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$clause" >> /var/app/data/channel_usage.log
  user_input="${PATH_INFO#/}"
  printf -v data '%s' "${user_input%$'\n'}"
  head -c 65536 -- "/var/app/data/$data"
}

show_accounts "$@"
