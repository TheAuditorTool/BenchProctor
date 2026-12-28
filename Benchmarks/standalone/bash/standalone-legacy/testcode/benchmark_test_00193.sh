#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_prices() {
  user_input="$HTTP_USER_AGENT"
  data="${user_input:0:1048576}"
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

finalize_prices "$@"
