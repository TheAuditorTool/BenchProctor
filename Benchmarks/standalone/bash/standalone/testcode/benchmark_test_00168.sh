#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_plans() {
  user_input="$HTTP_X_FORWARDED_FOR"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | sha256sum
}

submit_plans "$@"
