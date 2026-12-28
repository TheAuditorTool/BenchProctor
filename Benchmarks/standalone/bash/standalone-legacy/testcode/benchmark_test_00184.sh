#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_lots() {
  user_input="$HTTP_HOST"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

batch_lots "$@"
