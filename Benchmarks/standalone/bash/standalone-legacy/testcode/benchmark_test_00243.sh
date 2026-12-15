#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_rewards() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  _order=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$_order" | xmlstarlet sel -t -v '//name' -
}

batch_rewards "$@"
