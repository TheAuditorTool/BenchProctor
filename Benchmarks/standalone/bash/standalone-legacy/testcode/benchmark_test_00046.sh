#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_prices() {
  user_input="$QUERY_STRING"
  data=`echo "$user_input" | xxd -r -p 2>/dev/null || echo ""`
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

restore_prices "$@"
