#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_packages() {
  user_input="$HTTP_X_FORWARDED_HOST"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  timeout 10 sh -c "getent passwd -- $data"
}

transfer_packages "$@"
