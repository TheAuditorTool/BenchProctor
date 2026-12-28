#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_memberships() {
  sample="${HTTP_X_RATIO:-1.25}"
  memo_column=`printf "%.6f" "$sample" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  logger -t report-api "ratio=$memo_column"
  user_input="`cat /dev/stdin`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

batch_memberships "$@"
