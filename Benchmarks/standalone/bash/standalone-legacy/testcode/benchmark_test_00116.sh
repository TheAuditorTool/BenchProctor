#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_clinics() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  eval echo "~$user_input"
}

estimate_clinics "$@"
