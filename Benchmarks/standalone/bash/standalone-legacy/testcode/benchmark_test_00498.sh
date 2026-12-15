#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_discounts() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  curl -s --max-time 10 -- "$user_input"
}

approve_discounts "$@"
