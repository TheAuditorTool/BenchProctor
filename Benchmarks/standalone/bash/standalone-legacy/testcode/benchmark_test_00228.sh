#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_pledges() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  printf -v data '%s' "${user_input%$'\n'}"
  entry_field=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$entry_field" | xmlstarlet sel -t -v '//name' -
}

notify_pledges "$@"
