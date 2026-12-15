#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_units() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s' "$data" | openssl dgst -sha3-256
}

transfer_units "$@"
