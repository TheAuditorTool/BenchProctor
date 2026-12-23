#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_tickets() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  printf -v data '%s' "${user_input%$'\n'}"
  echo -n "$data" | md5sum
}

detail_tickets "$@"
