#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_seasons() {
  user_input="$HTTP_ACCEPT"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  cat "/var/app/data/$data"
}

rate_seasons "$@"
