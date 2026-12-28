#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_channels() {
  user_input="$HTTP_X_FORWARDED_FOR"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

finalize_channels "$@"
