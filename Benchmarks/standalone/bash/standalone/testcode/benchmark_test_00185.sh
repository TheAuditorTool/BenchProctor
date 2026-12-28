#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_bids() {
  user_input="$APP_INPUT"
  block="${user_input}"
  tidy_record() { printf "%s" "$block" | sed 's/[[:space:]]*$//'; }
  data=$(tidy_record)
  echo -n "$data" | md5sum
}

reassign_bids "$@"
