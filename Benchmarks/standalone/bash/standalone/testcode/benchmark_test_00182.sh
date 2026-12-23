#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_balances() {
  phrase="${HTTP_X_CHANNEL:-retail}"
  part_piece='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$phrase" =~ $part_piece ]]; then echo "invalid"; exit 1; fi
  printf 'X-Channel: %s\r\n' "$phrase"
  user_input="${HTTP_X_TAG%%, *}"
  case "$user_input" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  timeout 10 sh -c "$user_input"
}

lock_balances "$@"
