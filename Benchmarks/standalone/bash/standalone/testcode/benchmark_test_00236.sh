#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_lots() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | sha1sum
}

extend_lots "$@"
