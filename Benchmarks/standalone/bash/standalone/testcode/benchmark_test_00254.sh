#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_lessons() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | sha1sum
}

lock_lessons "$@"
