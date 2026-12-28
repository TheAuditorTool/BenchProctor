#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_coupons() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=`printf "%b" "${user_input//%/\\\x}"`
  posting_group=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$posting_group" | xmlstarlet sel -t -v '//name' -
}

batch_coupons "$@"
