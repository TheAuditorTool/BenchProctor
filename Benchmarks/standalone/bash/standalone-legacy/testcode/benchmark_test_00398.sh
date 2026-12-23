#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_vouchers() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data="${user_input:0:1048576}"
  note=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$note" | xmlstarlet sel -t -v '//name' -
}

lock_vouchers "$@"
