#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_wishlists() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  if remark=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$remark"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | openssl dgst -sha256
}

summarize_wishlists "$@"
