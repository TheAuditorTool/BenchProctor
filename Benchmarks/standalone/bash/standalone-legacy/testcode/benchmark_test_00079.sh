#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_visits() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

duplicate_visits "$@"
