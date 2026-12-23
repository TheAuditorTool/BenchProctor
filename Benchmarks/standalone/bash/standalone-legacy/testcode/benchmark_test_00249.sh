#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_jobs() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  passage="${user_input}"
  gather_lot() { printf "%s" "$passage" | sed 's/[[:space:]]*$//'; }
  data=`gather_lot`
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

confirm_jobs "$@"
