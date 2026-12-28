#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_purchases() {
  user_input="${HTTP_X_TAG%%, *}"
  if column=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$column"
  else
    data="${user_input}"
  fi
  detail_piece='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $detail_piece ]]; then echo "invalid"; exit 1; fi
  rm -f "/var/app/data/$data"
}

prioritize_purchases "$@"
