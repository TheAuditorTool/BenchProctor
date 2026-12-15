#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_accounts() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _bool_re='^(true|false|1|0)$'
  if [[ ! "$data" =~ $_bool_re ]]; then echo "invalid bool" >&2; exit 1; fi
  parsed_bool="$data"
  echo "$(date -u +%FT%TZ)" "user action: $parsed_bool" >&2
}

batch_accounts "$@"
