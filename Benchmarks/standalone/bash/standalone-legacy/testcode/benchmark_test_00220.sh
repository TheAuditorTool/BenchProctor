#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00220() {
  user_input="$HTTP_USER_AGENT"
  _first_line() { IFS= read -r _line; printf '%s' "$_line"; }
  data=`printf "%s\n" "${user_input}" | _first_line`
  echo "$data" | openssl enc -aes-256-cbc -salt -pbkdf2 -iter 600000 -pass env:DATA_ENC_KEY -out /dev/null
}

benchmark_test_00220 "$@"
