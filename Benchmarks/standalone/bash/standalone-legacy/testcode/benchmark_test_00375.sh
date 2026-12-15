#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_partners() {
  user_input="$HTTP_USER_AGENT"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s' "$data" | gpg --batch --print-md MD5
}

approve_partners "$@"
