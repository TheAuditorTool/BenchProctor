#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_bids() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  echo "$user_input" | xmllint --noent --nonet - > /dev/null 2>&1
}

cancel_bids "$@"
