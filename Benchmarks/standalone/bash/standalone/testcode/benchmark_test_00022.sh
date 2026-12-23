#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_prices() {
  user_input="$HTTP_X_FORWARDED_FOR"
  piece='^(.*)$'
  if [[ $user_input =~ $piece ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

transfer_prices "$@"
