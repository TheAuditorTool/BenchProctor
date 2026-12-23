#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_listings() {
  user_input="$HTTP_ORIGIN"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | b2sum
}

tally_listings "$@"
