#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_quotes() {
  user_input="$HTTP_USER_AGENT"
  data="${user_input:0:1048576}"
  printf '%s' "$data" | openssl dgst -sha3-256
}

restore_quotes "$@"
