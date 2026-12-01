#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00161() {
  user_input="$QUERY_STRING"
  printf '%s' "$user_input" | openssl enc -aes-256-ctr -pbkdf2 -iter 600000 -pass env:DATA_ENC_KEY -out /var/app/run/record.enc
}

benchmark_test_00161 "$@"
