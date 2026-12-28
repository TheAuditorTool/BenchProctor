#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_suppliers() {
  user_input="$HTTP_USER_AGENT"
  data=""
  data+="${user_input}"
  printf '%s' "$data" | b2sum
}

merge_suppliers "$@"
