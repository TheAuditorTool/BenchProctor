#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_positions() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  if portion=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$portion"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

notify_positions "$@"
