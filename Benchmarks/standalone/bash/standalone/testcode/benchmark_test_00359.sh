#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_partners() {
  user_input="$(cat /dev/stdin)"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$user_input" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$user_input"
  echo "$(date -u +%FT%TZ)" "user action: $processed" >&2
}

split_partners "$@"
