#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_proposals() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input:-default}"
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

pin_proposals "$@"
