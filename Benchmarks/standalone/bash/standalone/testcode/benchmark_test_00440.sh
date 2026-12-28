#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_parcels() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

suspend_parcels "$@"
