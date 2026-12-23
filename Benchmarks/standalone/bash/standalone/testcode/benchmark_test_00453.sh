#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_stores() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  if note=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$note"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | cksum -a blake2b
}

pause_stores "$@"
