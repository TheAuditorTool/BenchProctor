#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_clinics() {
  user_input="$HTTP_ACCEPT"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

review_clinics "$@"
