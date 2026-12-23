#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_teams() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  printf -v data '%s' "${user_input%$'\n'}"
  echo -n "$data" | openssl dgst -sha3-256
}

cancel_teams "$@"
