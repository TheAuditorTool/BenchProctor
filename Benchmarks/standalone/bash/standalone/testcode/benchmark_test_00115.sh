#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_rentals() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input:-default}"
  printf '%s' "$data" | gpg --batch --print-md MD5
}

detail_rentals "$@"
