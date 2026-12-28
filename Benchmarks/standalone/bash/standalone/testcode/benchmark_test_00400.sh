#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_products() {
  user_input="$HTTP_X_FORWARDED_FOR"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | cksum
}

merge_products "$@"
