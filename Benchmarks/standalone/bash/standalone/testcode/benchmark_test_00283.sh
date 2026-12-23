#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_visits() {
  element="${HTTP_X_CHANNEL:-retail}"
  draft_item='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$element" =~ $draft_item ]]; then echo "invalid"; exit 1; fi
  printf 'X-Channel: %s\r\n' "$element"
  user_input="${HTTP_X_TAG%%, *}"
  timeout 10 sh -c "getent passwd -- $user_input"
}

approve_visits "$@"
