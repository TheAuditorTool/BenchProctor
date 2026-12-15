#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_lots() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input:0:1048576}"
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

lock_lots "$@"
