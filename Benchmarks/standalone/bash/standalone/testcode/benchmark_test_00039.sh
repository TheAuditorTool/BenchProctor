#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_branches() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

price_branches "$@"
