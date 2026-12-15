#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_leads() {
  user_input="`cat /dev/stdin`"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

hold_leads "$@"
