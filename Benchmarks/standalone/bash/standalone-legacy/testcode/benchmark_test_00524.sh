#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_stores() {
  user_input="$HTTP_HOST"
  printf '%s' "$user_input" | cksum -a blake2b
}

confirm_stores "$@"
