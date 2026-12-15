#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_pledges() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _schema_re='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  echo "`date -u +%FT%TZ`" "user action: $processed" >&2
}

submit_pledges "$@"
