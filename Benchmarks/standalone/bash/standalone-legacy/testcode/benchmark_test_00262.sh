#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_channels() {
  user_input="`cat /dev/stdin`"
  data=`printf "%b" "$user_input"`
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

create_channels "$@"
