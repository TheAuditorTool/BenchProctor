#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_purchases() {
  user_input="$HTTP_USER_AGENT"
  data=""
  data+="${user_input}"
  printf '%s' "$data" | cksum
}

unlock_purchases "$@"
