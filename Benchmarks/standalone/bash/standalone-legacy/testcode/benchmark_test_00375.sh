#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_warranties() {
  user_input="$HTTP_HOST"
  printf '%s' "$user_input" | shasum -a 1
}

approve_warranties "$@"
