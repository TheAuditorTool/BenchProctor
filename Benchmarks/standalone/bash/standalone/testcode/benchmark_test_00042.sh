#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_benefits() {
  user_input="${PATH_INFO#/}"
  printf -v data '%s' "${user_input%$'\n'}"
  part=$(printf "%.6f" "$data" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  echo "$(date -u +%FT%TZ)" "user action: $part" >&2
}

assign_benefits "$@"
