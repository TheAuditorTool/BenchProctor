#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_returns() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:-default}"
  echo -n "$data" | openssl dgst -sha3-256
}

reserve_returns "$@"
