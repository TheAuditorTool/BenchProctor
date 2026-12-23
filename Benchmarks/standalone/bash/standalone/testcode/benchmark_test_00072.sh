#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_donations() {
  user_input="$(cat /dev/stdin)"
  printf '%s' "$user_input" | sha1sum
}

merge_donations "$@"
