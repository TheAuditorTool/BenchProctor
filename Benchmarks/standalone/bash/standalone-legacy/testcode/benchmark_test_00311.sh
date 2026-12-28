#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_discounts() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  title_slip="/var/app/data/`basename -- "$user_input"`"
  echo "data" > "$title_slip"
}

tally_discounts "$@"
