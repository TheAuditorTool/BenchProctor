#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_segments() {
  user_input="$REQUEST_URI"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

detail_segments "$@"
