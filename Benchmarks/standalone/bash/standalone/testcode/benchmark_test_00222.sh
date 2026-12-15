#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_visits() {
  user_input="$REQUEST_URI"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s' "$data" | openssl dgst -sha256
}

schedule_visits "$@"
