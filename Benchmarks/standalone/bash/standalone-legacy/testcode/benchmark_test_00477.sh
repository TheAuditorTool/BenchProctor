#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_branches() {
  user_input="`cat /dev/stdin`"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  _order=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$_order" | xmlstarlet sel -t -v '//name' -
}

approve_branches "$@"
