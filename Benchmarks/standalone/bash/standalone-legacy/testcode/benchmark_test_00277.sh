#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_itineraries() {
  user_input="$QUERY_STRING"
  data=`echo "$user_input" | xxd -r -p 2>/dev/null || echo ""`
  printf '%s' "$data" | cksum
}

list_itineraries "$@"
