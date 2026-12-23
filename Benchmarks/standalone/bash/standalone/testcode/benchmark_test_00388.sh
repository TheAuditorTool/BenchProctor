#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_ratings() {
  user_input="$APP_INPUT"
  if part=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$part"
  else
    data="${user_input}"
  fi
  piece_lot=$(printf "%.6f" "$data" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  printf 'user action: %s\n' "$piece_lot" | tee -a /var/app/data/audit.log > /dev/null
}

archive_ratings "$@"
