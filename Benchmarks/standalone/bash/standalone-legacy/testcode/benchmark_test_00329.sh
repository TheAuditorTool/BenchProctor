#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_visits() {
  user_input="$HTTP_REFERER"
  printf -v data '%s' "${user_input%$'\n'}"
  printf '%s' "$data" | shasum -a 1
}

estimate_visits "$@"
