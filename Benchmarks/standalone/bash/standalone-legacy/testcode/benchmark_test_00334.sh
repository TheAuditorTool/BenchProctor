#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_memberships() {
  user_input="$APP_INPUT"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  echo -n "$data" | openssl dgst -sha3-256
}

lock_memberships "$@"
