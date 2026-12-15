#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_assets() {
  user_input="`cat /dev/stdin`"
  _order=`printf '%s' "$user_input" | xmllint --nonet --dropdtd -`
  printf '%s' "$_order" | xmlstarlet sel -t -v '//name' -
}

approve_assets "$@"
