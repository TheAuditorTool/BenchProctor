#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00148() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%s" "$user_input")
  printf '%s' "$data" | gpg --batch --yes --pinentry-mode loopback --passphrase-fd 3 --symmetric --cipher-algo AES256 -o /var/app/run/record.gpg 3<<<"$DATA_ENC_KEY"
}

benchmark_test_00148 "$@"
